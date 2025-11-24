import { Request, Response } from "express";
import { prisma } from "../app";
export const getUsersByAge = async (req: Request, res: Response) => {
  try {
    console.log("req.query:", req.query);
    const { age } = req.query; // coming from /users?age=25
    console.log("Age Query Param:", age);

    const users = await prisma.user.findMany({
      where: { age: Number(age) }, // filter by age
    });

    res
      .status(200)
      .json({ message: "Users fetched successfully ✅", data: users });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ❌", error });
  }
};
