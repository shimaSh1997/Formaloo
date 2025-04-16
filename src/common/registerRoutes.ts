import {
  BodyHandler,
  ParamHandler,
  QueryHandler,
  RouteMetadata,
} from "./decorators";
import { Express, Request, Response } from "express";
import { HttpResponse } from "./HttpResponse";
import "reflect-metadata";

export const routesDoc: {
  Title: string | undefined;
  ModuleURL: string | undefined;
  SubModuleURL: string | undefined;
  IP: string | undefined;
  Port: string | number | undefined;
  version: string | undefined;
  Routes: any[];
  // Add a new property to store Swagger paths
  swagger?: {
    paths: Record<string, any>;
  };
} = {
  Title: process.env.APP_TITLE,
  ModuleURL: process.env.APP_MODULE_URL,
  SubModuleURL: process.env.APP_SUB_MODULE_URL,
  IP: process.env.APP_IP,
  Port: process.env.APP_PORT,
  version: process.env.APP_VERSION,
  Routes: [],
};

async function routesDocBuilder(controller: any) {
  let routes = controller.routes;

  routes = routes.map(({ method, path }: RouteMetadata) => ({
    Method: method.toString(),
    URL: `${controller.baseRoute}${path === "/" ? "" : path}`.replace(
      /\/{2,}/g,
      "/"
    ),
  }));
  routesDoc.Routes = [...routesDoc.Routes, ...routes];
}

// swagger test setup (use reflect metadata)
async function swaggerDocBuilder(controller: any) {
  if (!routesDoc.swagger) {
    routesDoc.swagger = {
      paths: {},
    };
  }

  if (controller.routes) {
    controller.routes.forEach((route: RouteMetadata) => {
      const fullPath =
        `${controller.baseRoute}${route.path === "/" ? "" : route.path}`.replace(
          /\/{2,}/g,
          "/"
        );
      // Using Reflect to retrieve metadata from the route handler
      const operationMetadata = Reflect.getMetadata(
        "api:operation",
        route.handler
      );
      const responsesMetadata =
        Reflect.getMetadata("api:responses", route.handler) || [];
      const bodyMetadata = Reflect.getMetadata("api:body", route.handler);

      if (operationMetadata) {
        // Initialize the path if it doesn't exist
        if (!routesDoc.swagger.paths[fullPath]) {
          routesDoc.swagger.paths[fullPath] = {};
        }
        routesDoc.swagger.paths[fullPath][route.method.toLowerCase()] = {
          summary: operationMetadata.summary,
          description: operationMetadata.description,
          responses: responsesMetadata.reduce((acc: any, resp: any) => {
            acc[resp.status] = {
              description: resp.description,
              content: {
                "application/json": {
                  schema: resp.schema,
                },
              },
            };
            return acc;
          }, {}),
          // Optionally add a requestBody if body metadata exists
          ...(bodyMetadata && {
            requestBody: {
              content: {
                "application/json": {
                  schema: bodyMetadata.schema,
                },
              },
            },
          }),
        };
      }
    });
  }
}

export const registerRoutes = (app: Express) => {
  const httpResponse = new HttpResponse({
    name: "main",
  });

  return (controller: any) => {
    if (controller.routes) {
      controller.routes.forEach((route: RouteMetadata) => {
        if (!controller.baseRoute)
          throw `controller.baseRoute(${controller.constructor.name}) is required!`;
        const fullPath =
          `${controller.baseRoute}${route.path === "/" ? "" : route.path}`.replace(
            /\/{2,}/g,
            "/"
          );

        app[route.method.toLowerCase()](
          fullPath,
          // authMiddleware(),
          // antiSSRF(),
          (req: Request, res: Response) => {
            const paramHandlers: Array<ParamHandler> =
              controller.paramHandlers || [];
            const queryHandlers: Array<QueryHandler> =
              controller.queryHandlers || [];
            const bodyHandlers: Array<BodyHandler> =
              controller.bodyHandlers || [];

            const args: any[] = [
              ...paramHandlers.map((handler: ParamHandler) => handler(req)),
              ...queryHandlers.map((handler: QueryHandler) => handler(req)),
              ...bodyHandlers.map((handler: BodyHandler) => handler(req)),
            ];

            // Call the handler with the correct context
            try {
              const result = route.handler.apply(controller, [
                req,
                res,
                ...args,
              ]);

              if (result instanceof Promise) {
                result
                  .then((resolvedResult) => {
                    if (!res.headersSent) {
                      res.send(resolvedResult);
                    }
                  })
                  .catch((error) => {
                    if (!res.headersSent) {
                      httpResponse.internalServerError({
                        res,
                      });
                    } else {
                      console.error(error);
                    }
                  });
              } else {
                if (!res.headersSent) {
                  res.send(result);
                }
              }
            } catch (error) {
              if (!res.headersSent) {
                httpResponse.internalServerError({
                  res,
                });
              } else {
                console.error(error);
              }
            }
          }
        );
      });
    }
    routesDocBuilder(controller);
    swaggerDocBuilder(controller);
  };
};
