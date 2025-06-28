import { Request, Response, NextFunction } from "express";
import * as yup from "yup";
import { headerSchema } from "./validators/auth.validator";
import { HttpResponse } from "./HttpResponse";

type ValidationSchema = yup.ObjectSchema<any>;
interface IUser {
  entityId: string;
  userId: string;
  sessionId: string;
  createDateTime: string;
  lastLogin: string;
  deviceId: string;
  deviceType: string;
  role: string;
}
export function authMiddleware(schema: ValidationSchema = headerSchema) {
  const httpResponse = new HttpResponse({ name: "" });
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.validate(req.headers, { abortEarly: false });

      req.user = JSON.parse(req.headers.user as string) as IUser;
      next();
    } catch (error) {
      return httpResponse.unAuthorized(res);
    }
  };
}

export function antiSSRF() {
  return async (req: Request, res: Response, next: NextFunction) => {
    const ipAddress = req.ip;
    console.log("ipAddress", ipAddress);
    const ipv4Address = ipAddress.replace(/^::ffff:/, "");
    if (
      ipv4Address === process.env.APP_LOCAL_HOST ||
      ipv4Address === process.env.DANGEROUS_IP ||
      ipv4Address === "192.168.5.217"
    )
      next();
    else {
      return res.status(404).json();
    }
  };
}
