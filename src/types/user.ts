export interface IAuthUser {
    entityId: string;
    userId: string;
    sessionId: string;
    createDateTime: string;
    lastLogin: string;
    deviceId: string;
    deviceType: string;
    role: string;
  }
  
  declare module "express-serve-static-core" {
    interface Request {
      user: IAuthUser;
    }
  }
  