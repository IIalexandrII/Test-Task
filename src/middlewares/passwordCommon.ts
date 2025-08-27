import bcrypt from 'bcryptjs';
import crypto from 'crypto';

function generateSalt(length: number = 12): string {
   return crypto.randomBytes(length).toString('hex').slice(0, 15);
}

async function hashPassword(password: string, salt: string): Promise<string> {
   const saltedPassword = password + salt;
   return await bcrypt.hash(saltedPassword, 12);
}

async function comparePassword(password: string, hashedPassword: string, salt: string): Promise<boolean> {
   const saltedPassword = password + salt;
   return await bcrypt.compare(saltedPassword, hashedPassword);
}

export default {generateSalt, hashPassword, comparePassword};