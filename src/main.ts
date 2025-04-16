import * as dotenv from "dotenv";
import cors from "cors";

dotenv.config();
import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import * as process from "node:process";
import { HttpResponse } from "./common/HttpResponse";
import mainDatabase from "./typeorm/mainDatabase";
import { registerRoutes, routesDoc } from "./common/registerRoutes";
import { surveyController } from "./modules/v1/surveys/survey.controller";
import("./types/user");
const app: Express = express();
const port = process.env.APP_PORT || 3017;

// CORS configuration
const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-User-ID",
    "X-Session-ID",
    "X-Company-ID",
    "X-Department-ID",
    "X-GateWay-ID",
  ],

  credentials: true,
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

// const routesDoc = {
//   Title: process.env.APP_TITLE,
//   ModuleURL: process.env.APP_MODULE_URL,
//   SubModuleURL: process.env.APP_SUB_MODULE_URL,
//   IP: process.env.APP_IP,
//   Port: process.env.APP_PORT,
//   version: process.env.APP_VERSION,
//   Routes: [],
// };

mainDatabase.getInstance().then(async () => {
  // Register routes for controllers
  const register = registerRoutes(app);

  register(new surveyController());
  // register(new OrderController());

  // api for gateway
  app.get(
    "/" + process.env.HASH + "/service-identification/",
    (req: Request, res: Response) => {
      res.json(routesDoc).status(200);
    }
  );
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// In main.ts (only for development)
if (process.env.NODE_ENV === "development") {
  console.log(routesDoc.swagger);
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup({
      openapi: "3.0.0",
      info: {
        title: process.env.APP_TITLE || "API Docs",
        version: process.env.APP_VERSION || "1.0.0",
        description: "API documentation",
      },
      servers: [
        {
          url: `http://localhost:${process.env.APP_PORT || 3017}`,
          description: "Development server",
        },
      ],
      paths: routesDoc.swagger?.paths || {},
      components: {
        schemas: {
          // Add your DTO definitions here
        },
      },
    })
  );
  console.log(
    `Swagger UI is available at http://localhost:${process.env.APP_PORT || 3017}/api-docs`
  );
}

// if (process.env.NODE_ENV === "development") {
//   // Swagger definition
//   const swaggerDefinition = {
//     openapi: "3.0.0",
//     url: "/api-docs/swagger.json",
//     info: {
//       title: "Product Identification API",
//       version: "1.0.0",
//       description: "API documentation for Product Identification Project ",
//       contact: {
//         email: "s-shioee@kavehglass.com",
//       },
//     },
//     servers: [
//       {
//         url: "http://192.168.5.235:" + port,
//         description: "Development server",
//       },
//     ],
//     apis: ["./src/modules/**/*.controller.ts", "./src/modules/**/*.dtos.ts"],
//     components: {
//       securitySchemes: {
//         userAuth: {
//           type: "apiKey",
//           name: "user",
//           in: "header",
//           description: "User Object",
//         },
//       },
//     },
//     security: [
//       {
//         userAuth: [],
//       },
//     ],
//   };

//   // Options for the swagger docs
//   const options = {
//     swaggerDefinition,
//     url: "/api-docs/swagger.json",
//     apis: ["./src/modules/**/*.controller.ts", "./src/modules/**/*.dtos.ts"],
//   };

//   // Initialize swagger-jsdoc
//   const swaggerSpec = swaggerJsdoc(options);

//   // Serve swagger docs
//   app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
//   console.log(`Swagger is running on http://localhost:${port}/api-docs`);
// }
