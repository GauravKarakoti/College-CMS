import { CreateUserSchema, SignUpSchema } from "common/inputs";
import { NETWORK } from "common/solana";
import { prismaClient } from "db/client";
import { Router } from "express";
import { adminAuthMiddleware } from "../middleware";
import jwt from "jsonwebtoken";
import axios from "axios";
import { TSSCli } from "solana-mpc-tss-lib/mpc";

export const MPC_SERVERS = [
    "http://localhost:3001",
    // "http://localhost:3002",
    // "http://localhost:3003",
]
export const MPC_THRESHOLD = Math.max(1, MPC_SERVERS.length - 1);
export const cli = new TSSCli(NETWORK)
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
    }, process.env.ADMIN_JWT_SECRET!);
    res.json({
        token
    });
});
router.post('/create-user', adminAuthMiddleware, async (req, res) => {
    const {success, data} = CreateUserSchema.safeParse(req.body);
    if(!success) {
        res.status(403).json({
            message: "Incorrect Credentials"
        });
        return;
    }
    const user = await prismaClient.User.create({
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: "USER"
    });
    const responses = await Promise.all(MPC_SERVERS.map(async (server) => {
        const response = await axios.post(`${server}/create-user`, {
            userId: user.id
        })
        return response.data
    }));
    console.log(responses)
    const aggregatedPublicKey = cli.aggregateKeys(responses.map((r) => r.publicKey), MPC_THRESHOLD);
    console.log(aggregatedPublicKey)
    await prismaClient.User
        .where({
            id: user.id
        }).updateFirst({
            publicKey: aggregatedPublicKey.aggregatedPublicKey
        })
    await cli.airdrop(aggregatedPublicKey.aggregatedPublicKey, 0.1);
    res.json({
        message: "User Created",
        user: {
            ...user,
            publicKey: aggregatedPublicKey.aggregatedPublicKey
        }
    })
})
export default router;