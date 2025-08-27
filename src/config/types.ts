declare global {
   namespace Express {
      interface Request {
         user?: {
            userId : number;
            email  : string;
         }
      }
   }
}

export interface IRegisterRequest{
   name        : string;
   surname     : string;
   patronymic? : string;
   birthDate   : Date;
   email       : string;
   password    : string;
}

export interface ILoginRequest{
   email    : string;
   password : string;
}

export interface IAuthUserData{
   userID : number;
   email  : string
}

export interface IGetUserQuery{
  id: string;
}

export interface IGetBlockUserQuery extends IGetUserQuery{
   isBlock: boolean;
}

export interface IUserResponse{
   name        : string;
   surname     : string;
   patronymic? : string | null;
   birthDate   : Date;
   email       :string;
   role        :string;
   isActive    :boolean;
   isBlocked   :boolean;
}

export interface IErrorResponse{
   errorMsg: string;
}

export interface IJwtPayload{
  userId : number;
  email  : string;
}