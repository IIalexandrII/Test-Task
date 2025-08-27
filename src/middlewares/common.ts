import { Request, Response, NextFunction } from "express";
import jwtCommon from "./jwtCommon";
import User from "../model/user";

async function checkAuth(req: Request<{},{}, any, any>, res:Response, next:NextFunction):Promise<void> {
   const authHeader = req.headers.authorization;
   if(!authHeader){
      res.status(401).json({errorMsg: "Not authorized, token missing"});
      return;
   }

   const [bearer, token] = authHeader.split(' ');
   if (bearer !== 'Bearer' || !token) {
      res.status(401).json({errorMsg: "Invalid token format. Use: Bearer <token>"});
      return;
   }
   try{
      const userData = jwtCommon.verifyToken(token);
      req.user ={
         userId: userData.userId,
         email : userData.email
      }
      next();
   }catch(e){
      res.status(401).json({errorMsg: "Invalid token: "+e});
      return
   }
}

async function checkBlock(req: Request<{},{}, any, any>, res:Response, next:NextFunction):Promise<void> {
   const currenUserIsBlocked = await User.findByPk(req.user?.userId, {attributes: ["IsBlocked"]});

   if(currenUserIsBlocked?.get("IsBlocked")){
      res.status(403).json({errorMsg: "Your account is blocked"});
      return;
   }
   next()
}

export default {checkAuth, checkBlock}