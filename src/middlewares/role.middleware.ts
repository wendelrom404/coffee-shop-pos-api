import { Request, Response, NextFunction } from "express";
import { UserRole } from "../enum/common.enum";

export const authorizeRole = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user; // Assuming user is attached to req in a previous middleware
    if (!user || !user.role) {
      return res.status(403).json({ message: "Forbidden: No role found" });
    }
    if (user.role !== UserRole.ADMIN) {
      return res.status(403).json({ message: "Forbidden: Insufficient role" });
    }
    next();
  };
};
