import { findAll } from "./user.service";
import type { Request, Response } from "express";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
     const users = await findAll();
     res.status(200).json({
       data: users,
       message: "Users retrieved successfully",
     });
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}