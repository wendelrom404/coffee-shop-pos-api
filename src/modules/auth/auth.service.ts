import { prisma } from "../../lib/prisma";
import { RegisterDataType, LoginDtoType } from "./auth.dto";
import { comparePasswords, hashPassword } from "../../utils/hash";

class AuthService {
  async validateUser(data: LoginDtoType) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (!user) {
      return { status: "not_found" };
    }
    const isPasswordValid = await comparePasswords(data.password, user.password);
    if (!isPasswordValid) {
      return { status: "invalid_password" };
    }
    const { password, ...userWithoutPassword } = user;
    return { status: "success", user: userWithoutPassword };
  }

  async registerUser(data: RegisterDataType) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      throw new Error("User already exists");
    }
    const hashedPassword = await hashPassword(data.password);
    const newUser = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
      },
    });
    console.log("newUser: ", newUser);
    return newUser;
  }
}

export default new AuthService();
