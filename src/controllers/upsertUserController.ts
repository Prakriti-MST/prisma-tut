import { Request, Response } from "express";
import { prisma } from "../app";

export const upsertUser = async (req: Request, res: Response) => {
  try {
    const { email, name, age } = req.body;

    const user = await prisma.user.upsert({
      where: { email }, // must be a unique field
      update: { name, age }, // fields to update if the user already exists
      create: { email, name, age }, // fields to use if the user doesn’t exist
    });

    res
      .status(200)
      .json({ message: "User upserted successfully ✅", data: user });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ❌", error });
  }
};
