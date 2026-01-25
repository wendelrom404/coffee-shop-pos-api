import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt";

export interface AuthenticatedRequest extends Request {
  user?: any; // You can replace 'any' with your user type
}
export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.sendStatus(401);
  }
  const decoded = verifyJwt(token);
  if (!decoded) {
    return res.sendStatus(403);
  }
  console.log("authenticated user: ", decoded);
  req.user = decoded;
  next();
};
