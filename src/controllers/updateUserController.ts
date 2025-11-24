import { Request, Response } from "express";
import { prisma } from "../app";

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const { name, email } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email },
    });

    res
      .status(200)
      .json({ message: "User updated successfully ✅", data: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ❌", error });
  }
};
