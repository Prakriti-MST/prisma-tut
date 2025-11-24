import express from "express";
import userRoutes from "./routes/userRoutes";
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);

export default app;
