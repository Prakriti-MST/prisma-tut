import { Request, Response } from "express";
import { prisma } from "../app";

export const postUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const user = await prisma.user.create({
      data: { name, email },
    });
    res
      .status(201)
      .json({ message: "User created successfully ✅", data: user });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ❌", error });
  }
};
