import express from "express";
import cors from "cors";
import { prismaClient } from "db/client";
import { authMiddleware } from "./middleware";
import jwt from "jsonwebtoken";
import { SignUpSchema } from "common/inputs";
const app = express();
app.use(cors());
app.use(express.json);
app.post('/signin', async (req, res) => {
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
app.get('/calendar/:courseId', authMiddleware, async (req, res) => {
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
app.listen(process.env.PORT || 3000, () => {
    console.log("Server Running!!")
});