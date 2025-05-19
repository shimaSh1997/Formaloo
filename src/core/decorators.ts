import "reflect-metadata";
import { getMetadataStorage } from "class-validator";
import { Request, Response, NextFunction } from "express";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
type RouteHandler = (...args: any[]) => any;

export interface RouteMetadata {
  method: HttpMethod;
  path: string;
  handler: RouteHandler;
  fullPath: string;
  propertyKey: string;
  summary: string;
  dto?: any;
}

type ControllerConstructor = new (...args: any[]) => any;

export function Controller(baseRoute: string = "") {
  return function (target: ControllerConstructor) {
    target.prototype.baseRoute = baseRoute;
    target.prototype.routes = target.prototype.routes || [];
  };
}

export function createHttpDecorator(method: HttpMethod) {
  return function (
    path?: string,
    summary?: string,
    dto?: any,
    responseDto?: any
  ) {
    return function (
      target: any,
      propertyKey: string,
      descriptor: PropertyDescriptor
    ) {
      if (!target.routes) {
        target.routes = [];
      }
      target.routes.push({
        method,
        path,
        propertyKey,
        handler: descriptor.value as RouteHandler,
        summary,
        dto,
        responseDto,
      });
    };
  };
}

export const Get = createHttpDecorator("GET");
export const Post = createHttpDecorator("POST");
export const Put = createHttpDecorator("PUT");
export const Delete = createHttpDecorator("DELETE");
export const Patch = createHttpDecorator("PATCH");

// Define types for parameter handlers
export type ParamHandler<T = string> = (req: Request) => T;
export type QueryHandler<T = string> = (req: Request) => T;
export type BodyHandler<T = any> = (req: Request) => T;

export function Param(paramName: string) {
  return function (target: any, propertyKey: string, index: number) {
    target.paramHandlers = target.paramHandlers || [];
    target.paramHandlers[index] = (req: Request) => req.params[paramName];
  };
}

export function Query(queryName: string) {
  return function (target: any, propertyKey: string, index: number) {
    target.queryHandlers = target.queryHandlers || [];
    target.queryHandlers[index] = (req: Request) => req.query[queryName];
  };
}

export function Body() {
  return function (target: any, propertyKey: string, index: number) {
    target.bodyHandlers = target.bodyHandlers || [];
    target.bodyHandlers[index] = (req: Request) => req.body;
  };
}
/**
 * Use multiple middlewares for a route
 * @param middlewares Array of middleware functions
 */
export function UseMiddlewares(
  ...middlewares: Array<
    (req: Request, res: Response, next: NextFunction) => void
  >
) {
  return function (
    target: any,
    key: string | symbol,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const req: Request = args[0];
      const res: Response = args[1];
      //const next: NextFunction = args[2];

      // Execute all middlewares in sequence
      let index = 0;

      const executeMiddleware = () => {
        if (index < middlewares.length) {
          const middleware = middlewares[index++];
          middleware(req, res, executeMiddleware);
        } else {
          originalMethod.apply(this, args);
        }
      };

      executeMiddleware();
    };
  };
}
