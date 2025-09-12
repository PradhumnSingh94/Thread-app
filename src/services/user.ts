import { prisma } from "../lib/db.js";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";

interface userPayload {
    name: string,
    email: string,
    password: string
}

class UserService {
    private static saltRounds: number = 8;
    private static JWT_SECRET: string = process.env.JWT_SECRET || `$uperm@n&Thread`;

    private static async hashPassword (pass: string) {
        const hashed = await bcrypt.hash(pass, this.saltRounds);
        return hashed;
    }   

    private static async verifyHashPassword (pass: string, hashedPass: string) {
        const isCorrectPass = bcrypt.compare(pass, hashedPass);
        return isCorrectPass;
    }

    public static async getUser(id: string) {
        return await prisma.user.findUnique({
            where: { id }
        });
    }

    public static async findUserByEmail(email: string) {
        return await prisma.user.findUnique({
            where: { email }
        });
    }

    public static async createUser(user: userPayload) {
        const { email, name, password } = user;
        const userByEmail = await UserService.findUserByEmail(email);
        if(userByEmail) throw new Error("User already exists");
        const hashedPass = await UserService.hashPassword(password);
        try {
        const newUser = await prisma.user.create({
          data: {
            name: name,
            email: email,
            password: hashedPass
          },
        });
        const tokenPayload = {
            id: newUser.id,
            name: name,
            email: email
        }
        const token = JWT.sign(tokenPayload, this.JWT_SECRET)
        return {
            token,
            user: newUser
        };
      } catch (error) {
        throw new Error("Failed to create user");
      }
    }

    public static async verifyUser (payload:{email: string, password: string}) {
        const {email, password} = payload;
        const isUser = await UserService.findUserByEmail(email);
        if(!isUser) throw new Error("User not found");
        const hashedPass = await UserService.verifyHashPassword(password, isUser.password);
        if(!hashedPass) throw new Error("Password incorrect!");
        const tokenPayload = {
            id: isUser.id,
            name: isUser.name,
            email: isUser.email
        }
        const token = JWT.sign(tokenPayload, this.JWT_SECRET)
        return {
            token,
            user: isUser
        };
    }
}

export default UserService;