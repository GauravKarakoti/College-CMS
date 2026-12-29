import { SendSchema, SignUpSchema } from "common/inputs";
import { prismaClient } from "db/client";
import { Router } from "express";
import { authMiddleware } from "../middleware";
import jwt from "jsonwebtoken";
import axios from "axios";
import { cli, MPC_SERVERS, MPC_THRESHOLD } from "./admin";
import { NETWORK } from "common/solana";

const router = Router();
router.post('/signin', async (req, res) => {
    const {success, data} = SignUpSchema.safeParse(req.body);
    if(!success) {
        res.status(403).json({
            message: "Incorrect Credential"
        });
        return;
    }
    const email = data.email;
    const password = data.password;
    const user = await prismaClient.User
        .where({
            email
        }).first();
    if(!user) {
        res.status(403).json({
            message: "User Not Found"
        });
        return;
    }
    // TODO: Add password hashing
    if(user.password !== password) {
        res.status(403).json({
            message: "Incorrect Credential"
        });
        return;
    }
    const token = jwt.sign({
        userId: user.id
    }, process.env.JWT_SECRET!);
    res.json({
        token
    });
});
router.get('/calendar/:courseId', authMiddleware, async (req, res) => {
    const courseId = req.params.courseId;
    const course = await prismaClient.Course
        .where({
            id: courseId as string
        }).first()
    const purchase = await prismaClient.Purchases
        .where({
            userId: req.userId!,
            courseId: courseId as string
        }).first()
    if(!purchase) {
        res.status(411).json({
            message: "You dont have access to the course"
        })
        return;
    }
    if(!course) {
        res.status(411).json({
            message: "Course with id not found"
        })
        return;
    }
    res.json({
        id: course!.id,
        calendarId: course!.calendarNotionId
    })
});
router.get("/courses", authMiddleware, async(req, res) => {
    const courses = prismaClient.Course
        .where((c) =>
            c.purchase.some((p) => p.userId.eq(req.userId!))
        ).all();
    res.json({
        courses: (await courses).map(c => ({
            id: c.id,
            title: c.title,
            slug: c.slug
        }))
    });
})
router.post('/send', authMiddleware, async (req, res) => {
    const {success, data} = SendSchema.safeParse(req.body);
    const blockhash = cli.recentBlockHash();
    if(!success) {
        res.status(403).json({
            message: "Incorrect Credentials"
        });
        return;
    }
    if (!req.userId) {
        res.status(401).json({
            message: "Unauthorized"
        });
        return;
    }
    const user = await prismaClient.User
        .where({
            id: req.userId
        }).first();
    if (!user) {
        res.status(403).json({
            message: "User Not Found"
        })
        return;
    }
    const step1Responses = await Promise.all(MPC_SERVERS.map(async (server) => {
        try {
            const response = await axios.post(`${server}/send/step-1`, {
                to: data.to,
                amount: data.amount,
                userId: req.userId,
                recentBlockhash: blockhash
            })
            return response.data;
        } catch(e) {
            console.error(e)
            return null;
        }
    }))
    console.log(step1Responses)
    const step2Responses = await Promise.all(MPC_SERVERS.map(async (server, index) => {
        console.log({
            to: data.to,
            amount: data.amount,
            userId: req.userId,
            recentBlockhash: blockhash,
            step1Response: JSON.stringify(step1Responses[index]),
            allPublicNonces: step1Responses.map((r) => r.response.publicNonce)
        })
        const response = await axios.post(`${server}/send/step-2`, {
            to: data.to,
            amount: data.amount,
            userId: req.userId,
            recentBlockhash: blockhash,
            step1Response: JSON.stringify(step1Responses[index]),
            allPublicNonces: step1Responses.map((r) => r.response.publicNonce)
        })
        return response.data;
    }))
    console.log(step2Responses)
    const partialSignatures = step2Responses.map((r) => r.response);
    const transactionDetails = {
        amount: data.amount,
        to: data.to,
        from: user.publicKey,
        network: NETWORK,
        memo: undefined,
        recentBlockhash: blockhash
    }
    const signature = await cli.aggregateSignaturesAndBroadcast(
        JSON.stringify(partialSignatures),
        JSON.stringify(transactionDetails),
        JSON.stringify({
            aggregatedPublicKey: user.publicKey,
            participantKeys: step2Responses.map((r) => r.publicKey),
            threshold: MPC_THRESHOLD
        }),
    )
    res.json({
        signature
    })
})
export default router;