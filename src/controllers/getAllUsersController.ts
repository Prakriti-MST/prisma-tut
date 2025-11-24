import { Request, Response } from "express";
import { prisma } from "../app"; // assuming you exported prisma client from app.ts

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    // extract pagination params
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    // calculate how many records to skip
    const skip = (page - 1) * limit;

    // get total user count (for total pages info)
    const totalUsers = await prisma.user.count();

    // fetch paginated users with profile + posts included
    const users = await prisma.user.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }, // newest users first
      include: {
        profile: true, // include profile relation
        posts: {
          include: {
            tag: true, // include tags for each post
          },
        },
      },
    });

    res.status(200).json({
      message: "Users fetched successfully ✅",
      pagination: {
        totalUsers,
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        limit,
      },
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      message: "Internal Server Error ❌",
      error,
    });
  }
};
