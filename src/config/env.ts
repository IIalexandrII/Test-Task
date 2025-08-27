import { config } from 'dotenv';
import path from 'path';

config({ path: path.resolve(__dirname, '../../.env') });

interface Env {
   PORT:   number;
   ADDRES: string;

   DB_HOST:     string;
   DB_PORT:     number;
   DB_NAME:     string;
   DB_USER:     string;
   DB_PASSWORD: string;

   SECRET: string;
   EXPIRE: string;

   NODE_ENV:string
}

function getEnv():Env {
   return {
      PORT:   parseInt(process.env.PORT || '3001'),
      ADDRES: process.env.ADDRES || 'localhost',

      DB_HOST:     process.env.DB_HOST || "localhost",
      DB_PORT:     process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
      DB_NAME:     process.env.DB_NAME || "testtask",
      DB_USER:     process.env.DB_USER || "root",
      DB_PASSWORD: process.env.DB_PASSWORD || "",
      
      SECRET: process.env.SECRET!,
      EXPIRE: process.env.EXPIRE!,

      NODE_ENV: process.env.NODE_ENV || "dev"
   }
}

const env = getEnv();

export default env;