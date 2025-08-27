import { Sequelize } from 'sequelize';
import env from './env';

export const sequelize: Sequelize = new Sequelize(
   env.DB_NAME, env.DB_USER, env.DB_PASSWORD,{
      host: env.DB_HOST,
      port: env.DB_PORT,
      dialect: "mysql",
      logging: true,
      pool: {
         max: 20,
         min: 0,
         acquire: 30_000,
         idle: 10_000
      },
      define: {
         timestamps: false,
         freezeTableName: true
      }
   }
)

export async function testConnection(sequelize: Sequelize): Promise<boolean>{
   try{
      await sequelize.authenticate();
      console.log("connect DB OK");
      return true;
   }catch(e){
      console.error("connect DB ERROR: ",e);
      return false;
   }
} 

export async function syncDB(sequelize: Sequelize): Promise<boolean> {
   try{
      await sequelize.sync({ 
         //force: env.NODE_ENV === "dev" // recreate
      });
      console.log("sync DB OK");
      return true;
   }catch(e){
      console.error("sync DB ERROR: ",e);
      return false;
   }
}

export default {sequelize, testConnection, syncDB}