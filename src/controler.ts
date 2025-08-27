import { Request, Response } from "express";

import { ILoginRequest, IRegisterRequest, IGetUserQuery, IAuthUserData, IUserResponse, IErrorResponse, IGetBlockUserQuery } from "./config/types";
import jwtCommon from "./middlewares/jwtCommon";
import passwordCommon from "./middlewares/passwordCommon";
import validateCommon from "./middlewares/validateCommon";

import User from "./model/user";
import env from "./config/env";


async function userReg(req: Request<{}, {}, IRegisterRequest>, res:Response):Promise<void> {
   const checkResult = validateCommon.registerSchema.validate(req.body,{abortEarly: false})
   if(checkResult.error){
      const errorMessage = checkResult.error.details.map(item=>item.message).join(", ");
      res.status(400).json({errorMsg: errorMessage});
      return;
   }

   //!!!!!!!!
   const existingUser = await User.findOne({ where: { Email: req.body.email } });
   if (existingUser) {
      res.status(400).json({errorMsg: "the user is already registered"});
      return;
   }
   //!!!!!!!!

   const salt:string = passwordCommon.generateSalt();
   const hashPass: string = await passwordCommon.hashPassword(req.body.password, salt);

   const user = await User.create({
      Name: req.body.name,
      Surname: req.body.surname,
      Patronymic: req.body.patronymic || null,
      BirthDate: req.body.birthDate,
      Email: req.body.email,
      Password: hashPass,
      Salt: salt
   });

   res.status(200).json({
      token: jwtCommon.generateToken({userId: user.Id, email: user.Email}), 
      expiresIn: env.EXPIRE,
      message: "user registered successfully"
   });
   return;
}

async function userLogin(req:Request<{}, {}, ILoginRequest>, res:Response): Promise<void> {
   const checkResult = validateCommon.loginSchema.validate(req.body, {
      abortEarly: false
   });
   if(checkResult.error){
      const errorMessage = checkResult.error.details.map(item=>item.message).join(", ");
      res.status(400).json({errorMsg: errorMessage});
      return;
   }

   const existingUser = await User.findOne({ where: { Email: req.body.email } });
   if (!existingUser) {
      res.status(401).json({errorMsg: "the user is unregistered"});
      return;
   }
   if(existingUser.IsBlocked){
      res.status(403).json({errorMsg: "Your account is blocked"});
      return;
   }
   if (!(await passwordCommon.comparePassword(req.body.password ,existingUser.Password, existingUser.Salt))){
      res.status(401).json({errorMsg: "bad password"});
      return;
   }
   
   res.status(200).json({
      token: jwtCommon.generateToken({userId: existingUser.Id, email: existingUser.Email}), 
      expiresIn: env.EXPIRE,
      message: "user login successfully"
   });
}

async function updateToken(req:Request, res:Response) {
   res.status(200).json({
      token: jwtCommon.generateToken({userId: req.user!.userId, email: req.user!.email}), 
      expiresIn: env.EXPIRE,
      message: "token has been updated"
   });
}


async function getUser(req: Request<{}, {}, {}, IGetUserQuery>, res: Response<IUserResponse | IErrorResponse>): Promise<void>{
   const requestedId = parseInt(req.query.id);
    
   if (isNaN(requestedId)) {
      res.status(400).json({ errorMsg: "ID must be integer" });
      return;
   }
   
   const currentUser = await User.findOne({ where: { Id: req.user?.userId } });

   if (req.user?.userId === requestedId){
      res.status(200).json({
         name      : currentUser!.Name,
         surname   : currentUser!.Surname,
         patronymic: currentUser!.Patronymic,
         birthDate : currentUser!.BirthDate,
         email     : currentUser!.Email,
         role      : currentUser!.Role ? "admin" : "user",
         isActive  : currentUser!.IsActive, 
         isBlocked : currentUser!.IsBlocked 
      });
      return
   }
   if (currentUser!.Role){
      const userFound = await User.findOne({ where: { Id: req.query.id } });

      if (!userFound) { res.status(400).json({errorMsg: "User not found"}); return; }

      res.status(200).json({
         name      : userFound.Name,
         surname   : userFound.Surname,
         patronymic: userFound.Patronymic,
         birthDate : userFound.BirthDate,
         email     : userFound.Email,
         role      : userFound.Role ? "admin" : "user",
         isActive  : userFound.IsActive,
         isBlocked : userFound.IsBlocked 
      });
      return
   }
   res.status(403).json({errorMsg: "Access denied"});
}

async function getAllUsers(req: Request, res: Response<IUserResponse[] | IErrorResponse>): Promise<void>{
   const currentRole = await User.findByPk(req.user?.userId, {attributes: ["Role"]});

   if (!currentRole?.get("Role")){
      res.status(403).json({errorMsg: "Access denied"});
      return;
   }
   const allUsers = await User.findAll({
      attributes: ["Id", "Name", "Surname", "Patronymic", "BirthDate", "Email", "Password", "Role", "IsActive", "IsBlocked"]
   });
   const users: IUserResponse[] = allUsers.map(user => {
      return {
         name      : user.Name,
         surname   : user.Surname,
         patronymic: user.Patronymic,
         birthDate : user.BirthDate,
         email     : user.Email,
         role      : user.Role ? "admin" : "user",
         isActive  : user.IsActive,
         isBlocked : user.IsBlocked
      };
   });

   res.status(200).json(users);
}


async function blockUsrer(req: Request<{}, {}, {}, IGetBlockUserQuery>, res: Response) {
   const checkResult = validateCommon.blockUserSchema.validate(req.query, {
      abortEarly: false
   });
   if(checkResult.error){
      const errorMessage = checkResult.error.details.map(item=>item.message).join(", ");
      res.status(400).json({errorMsg: errorMessage});
      return;
   }
   
   const requestedId = parseInt(req.query.id);
   
   const currentUser = await User.findOne({ where: { Id: req.user?.userId } });

   if (req.user?.userId === requestedId){
      const user = await User.findByPk(requestedId);
      user!.IsBlocked = req.query.isBlock;
      await user?.save();
      res.status(200).json({msg:`user ${requestedId} block status has been changed to ${req.query.isBlock}`});
      return
   }
   if (currentUser!.Role){
      const user = await User.findByPk(requestedId);
      if(!user){ res.status(400).json({errorMsg: "User not found"}); return; }
      user.IsBlocked = req.query.isBlock;
      await user?.save();
      res.status(200).json({msg:`user ${requestedId} block status has been changed to ${req.query.isBlock}`});
      return
   }
   res.status(403).json({errorMsg: "Access denied"});
}

export default {userReg, getUser, userLogin, getAllUsers, blockUsrer, updateToken}