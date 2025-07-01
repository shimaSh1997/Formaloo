import { DataSource, DataSourceOptions } from "typeorm";
import * as dotenv from "dotenv";
import { SurveyEntity } from "../modules/v1/surveys/survey.entity";
import { QuestionEntity } from "../modules/v1/question/question.entity";
import { QuestionOptionEntity } from "../modules/v1/questionOption/questionOption.entity";
import { TextConstraintEntity } from "../modules/v1/textConstraint/textConstraint.entity";
import { NumberConstraintEntity } from "../modules/v1/numberConstraint/numberConstraint.entity";
import { MultipleChoiceConstraintEntity } from "../modules/v1/multipleChoiceConstraint/multipleChoiceConstraint.entity";
import { AnswerLogEntity } from "../modules/v1/answerLog/answerLog.entity";
import { RefrenceConnectorEntity } from "../modules/v1/refrenceConnector/refrenceConnector.entity";

dotenv.config();

const options: DataSourceOptions = {
  type: "mssql",
  host: process.env.MSSQL_DATABASE_HOST,
  username: process.env.MSSQL_DATABASE_USERNAME,
  password: process.env.MSSQL_DATABASE_PASSWORD,
  database: process.env.MSSQL_DATABASE_NAME,
  synchronize: process.env.MSSQL_DATABASE_SYNCHRONIZE === "true", // این قسمت برای همگام‌سازی اتوماتیک ساختار دیتابیس
  logging: process.env.MSSQL_DATABASE_LOADING === "true",
  entities: [
    SurveyEntity,
    QuestionEntity,
    QuestionOptionEntity,
    TextConstraintEntity,
    NumberConstraintEntity,
    MultipleChoiceConstraintEntity,
    AnswerLogEntity,
    RefrenceConnectorEntity
  ],
  migrations: [__dirname + "/migrations/*.ts"],
  subscribers: [],
  options: {
    trustServerCertificate:
      process.env.MSSQL_TRUST_SERVER_CERTIFICATE === "true",
  },
  //dropSchema: true, // این قسمت برای حذف کامل جداول هنگام اجرای پروژه
};

export const dataSource = new DataSource(options);
