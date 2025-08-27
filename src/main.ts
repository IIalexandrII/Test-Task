import express, { Application } from 'express';

import env from './config/env';
import router from './routs';
import DB, { sequelize } from './config/database';

const app: Application = express();
const port: number = env.PORT;
const adress: string = env.ADDRES;

app.use(express.json());
app.use(router);

async function starApp(): Promise<void> {
   if (!(await DB.testConnection(sequelize))) return;
   if (!(await DB.syncDB(sequelize))) return;

   app.listen(port, adress, (): void => {
      console.log(`http://${adress}:${port}`);
   });
}


starApp();

