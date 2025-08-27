import jwt, { SignOptions } from "jsonwebtoken";

import env from "../config/env";
import { IJwtPayload } from "../config/types";

function generateToken(payload: IJwtPayload): string {
   return jwt.sign(payload, env.SECRET, {expiresIn:env.EXPIRE} as SignOptions);
}

function verifyToken(token: string): IJwtPayload {
   try {
      return jwt.verify(token, env.SECRET) as IJwtPayload;
   } catch (error) {
      throw new Error("Invalid or expired token");
   }
}

function decodeToken(token: string): IJwtPayload | null {
   try {
      return jwt.decode(token) as IJwtPayload;
   } catch {
      return null;
   }
}

export default {generateToken, verifyToken, decodeToken}