import * as dotenv from "dotenv";
import cors from "cors";

dotenv.config();
import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
import swaggerUi from "swagger-ui-express";
import * as process from "node:process";
import mainDatabase from "./typeorm/mainDatabase";
import { registerRoutes, routesDoc } from "./core/registerRoutes";
import { surveyController } from "./modules/v1/surveys/survey.controller";
import { questionController } from "./modules/v1/question/question.controller";
import { questionOptionController } from "./modules/v1/questionOption/questionOption.controller";
import { answerLogController } from "./modules/v1/answerLog/answerLog.controller";
import { refrenceConnectorController } from "./modules/v1/refrenceConnector/refrenceConnector.controller";
import("./types/user");
const app: Express = express();
const port = process.env.APP_PORT || 3017;

// CORS configuration
const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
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
// const corsOptions = {
//   origin: "*",
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   credentials: false,
// };

app.use(cors(corsOptions));
// app.options("*", cors(corsOptions)); // handle preflight globally
app.use(bodyParser.json());

mainDatabase.getInstance().then(async () => {
  // Register routes for controllers
  const register = registerRoutes(app);
  const controllers = [
    surveyController,
    questionController,
    questionOptionController,
    answerLogController,
    refrenceConnectorController
  ];

  // Register all routes
  controllers.forEach((ctrl) => register(new ctrl()));

  // api for gateway
  app.get(
    "/" + process.env.HASH + "/service-identification/",
    (req: Request, res: Response) => {
      res.json(routesDoc).status(200);
    }
  );

  // Swagger UI in development
  if (process.env.NODE_ENV === "development") {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(routesDoc.swagger));
    console.log(`Swagger is running at http://192.168.5.178:${port}/api-docs`);
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
