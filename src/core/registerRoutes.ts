import {
  BodyHandler,
  ParamHandler,
  QueryHandler,
  RouteMetadata,
} from "./decorators";
import { Express, Request, Response } from "express";
import { HttpResponse } from "./HttpResponse";
import "reflect-metadata";
import { generateExampleFromSchema, getSchema } from "./swaggerDocBuilder";
import * as yup from "yup";

// Swagger & custom route doc
export const routesDoc = {
  Title: process.env.APP_TITLE,
  ModuleURL: process.env.APP_MODULE_URL,
  SubModuleURL: process.env.APP_SUB_MODULE_URL,
  IP: process.env.APP_IP,
  Port: process.env.APP_PORT,
  version: process.env.APP_VERSION,
  Routes: [],
  swagger: {
    openapi: "3.0.0",
    info: {
      title: process.env.APP_TITLE || "API Docs",
      version: process.env.APP_VERSION || "1.0.0",
      description: "API documentation",
    },
    servers: [
      {
        url: `http://${process.env.APP_IP || "192.168.5.178"}:${process.env.APP_PORT || 3017}`,
        description: "Development server",
      },
    ],
    paths: {},
  },
};

// new setup with swagger generator test
export function registerRoutes(app: Express) {
  return (controllerInstance: any) => {
    const baseRoute = controllerInstance.baseRoute || "";
    const routes: RouteMetadata[] = controllerInstance.routes || [];
    const httpResponse = new HttpResponse({
      name: controllerInstance.constructor.name,
    });

    routes.forEach((route: RouteMetadata) => {
      const fullPath = `/${baseRoute}${route.path || ""}`.replace(
        /\/{2,}/g,
        "/"
      );
      const method = route.method.toLowerCase();
      const handler =
        controllerInstance[route.propertyKey].bind(controllerInstance);

      const swaggerPath = fullPath.replace(/:([a-zA-Z0-9_]+)/g, "{$1}");

      routesDoc.Routes.push({
        Method: route.method.toUpperCase(),
        URL: swaggerPath,
      });

      let requestBody = undefined;
      let schema = undefined;

      if (
        route.dto &&
        route.dto instanceof yup.ObjectSchema &&
        route.method !== "GET"
      ) {
        schema = getSchema(route.dto);
        requestBody = {
          required: true,
          content: {
            "application/json": {
              schema,
              example: generateExampleFromSchema(schema),
            },
          },
        };
      }

      const swaggerParams =
        controllerInstance.paramMeta?.[route.propertyKey] || [];

      const queryParams =
        controllerInstance.constructor.queryMeta?.[route.propertyKey] || [];

      const paramParams =
        controllerInstance.constructor.paramMeta?.[route.propertyKey] || [];

      const headerParams =
        controllerInstance.constructor.headerMeta?.[route.propertyKey] || [];

      const parameters = [...queryParams, ...paramParams, ...headerParams];
      // console.dir(parameters, { depth: null });

      routesDoc.swagger.paths[swaggerPath] = {
        ...(routesDoc.swagger.paths[swaggerPath] || {}),
        [method]: {
          tags: [controllerInstance.constructor.name],
          summary: route.summary,
          parameters: parameters,
          requestBody,
          responses: {
            200: {
              description: "Success",
              content: {
                "application/json": {
                  example: { message: "OK" },
                },
              },
            },
          },
        },
      };

      // Register Express route with body/query/param handler support
      app[method](fullPath, async (req: Request, res: Response) => {
        const paramHandlers: ParamHandler[] =
          controllerInstance.paramHandlers || [];
        const queryHandlers: QueryHandler[] =
          controllerInstance.queryHandlers || [];
        const bodyHandlers: BodyHandler[] =
          controllerInstance.bodyHandlers || [];

        const args: any[] = [
          ...paramHandlers.map((handler: ParamHandler) => handler(req)),
          ...queryHandlers.map((handler: QueryHandler) => handler(req)),
          ...bodyHandlers.map((handler: BodyHandler) => handler(req)),
        ];

        try {
          const result = await Promise.resolve(handler(req, res, ...args));
          if (!res.headersSent) {
            res.send(result);
          }
        } catch (error) {
          console.error(error);
          if (!res.headersSent) {
            httpResponse.internalServerError({ res });
          }
        }
      });
    });
  };
}
