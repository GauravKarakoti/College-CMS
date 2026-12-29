import { NETWORK } from "common/solana";
import { prismaClient } from "db/client";
import express from "express";
import cors from "cors";
import { TSSCli } from "solana-mpc-tss-lib/mpc";
const cli = new TSSCli(NETWORK);
const app = express();
app.use(express.json())
app.use(cors())
app.post("/create-user", async (req, res) => {
    const {userId} = req.body;
    const participant = await cli.generate();
    console.log(participant)
    await prismaClient.KeyShare.create({
        userId,
        publicKey: participant.publicKey,
        secretKey: participant.secretKey,
        updateAt: new Date()
    });
    res.json({
        publicKey: participant.publicKey
    })
})
app.post('/send/step-1', async (req, res) => {
    const {to, amount, userId, recentBlockhash} = req.body;
    console.log(req.body);
    console.log(userId);
    const user = await prismaClient.KeyShare
        .where({
            userId
        }).first()
    if(!user) {
        res.status(403).json({
            message: "User Not Found"
        })
        return;
    }
    const response = await cli.aggregateSignStepOne(
        user.secretKey,
        to,
        amount,
        undefined,    // Optional Memo
        recentBlockhash
    );
    res.json({
        response
    })
})
app.post('/send/step-2', async(req, res) => {
    const {to, amount, userId, recentBlockhash, step1Response, allPublicNonces} = req.body;
    console.log(req.body);
    console.log(userId);
    const user = await prismaClient.KeyShare
        .where({
            userId
        }).first()
    if(!user) {
        res.status(403).json({
            message: "User Not Found"
        })
        return;
    }
    console.log(step1Response)
    const response = await cli.aggregateSignStepTwo(
        step1Response,
        user.secretKey,
        to,
        amount,
        allPublicNonces,
        undefined,
        recentBlockhash
    )
    res.json({
        response,
        publicKey: user.publicKey
    })
})
app.listen(3001, () => {
    console.log("MPC Backend running on port 3001!!")
})