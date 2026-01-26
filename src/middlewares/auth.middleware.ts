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
  // Check for JWT in Authorization header or accessToken cookie
  let token: string | undefined;
  const authHeader = req.headers["authorization"];
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }
  console.log('token: ', token);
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
