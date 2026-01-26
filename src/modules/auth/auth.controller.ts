import type { Request, Response } from "express";
import authService from "./auth.service";
import { RegisterDto, LoginDto } from "./auth.dto";
import { signJwt } from "../../utils/jwt";
import { NODE_ENV } from "../../enum/node.enum";

export const login = async (req: Request, res: Response) => {
  const parseResult = LoginDto.safeParse(req.body);
  if (!parseResult.success) {
    return res
      .status(400)
      .json({ message: "Invalid request data", errors: parseResult.error });
  }
  try {
    const result = await authService.validateUser({
      email: parseResult.data.email,
      password: parseResult.data.password,
    });
    if (result.status === "success" && result.user) {
      const token = signJwt(result.user); // sign user object directly
      res.cookie("accessToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === NODE_ENV.PRODUCTION,
        sameSite: "strict",
        maxAge: 3600000, // 1 hour
      });
      res.status(200).json({
        data: result.user,
        token,
        message: "Login successful",
      });
    } else if (result.status === "not_found") {
      res.status(401).json({ message: "Invalid email or password" });
    } else if (result.status === "invalid_password") {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const register = async (req: Request, res: Response) => {
  const result = RegisterDto.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid request data", errors: result.error });
  }
  if (result.data.password !== result.data.confirmPassword) {
    return res
      .status(400)
      .json({ message: "Password and confirm password do not match" });
  }
  // Exclude confirmPassword before passing to service
  const { confirmPassword, ...registrationData } = result.data;
  try {
    const newUser = await authService.registerUser(registrationData);
    res.status(201).json({
      data: newUser,
      message: "User registered successfully",
    });
  } catch (error) {
    if (error instanceof Error && error.message === "User already exists") {
      res.status(409).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Internal server error" });
    }
  }
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === NODE_ENV.PRODUCTION,
    sameSite: "strict",
  });
  res.status(200).json({ message: "Logout successful" });
}
