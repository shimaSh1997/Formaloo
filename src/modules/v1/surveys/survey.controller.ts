import { Request, Response } from "express";
import {
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";
import { SurveyService } from "./survey.service";
import { CreateSurveyDto } from "./dtos/create.dto";
import { SurveyEntity } from "./survey.entity";
import {
  ValidateBody,
  ValidateHeaders,
  ValidateParams,
  ValidateQuery,
} from "../../../core/validators";
import { paginationParamsValidation } from "../../../core/validators/paginationParams.validator";
import { universalIdInParamsValidate } from "../../../core/validators/getByUniversalId.validator";
import { GetSurveyDto } from "./dtos/get.dto";
import { surveyIdParamsValidate } from "./validators/getBySurveyId.validator";
import { userIdValidate } from "./validators/header.validator";
import { UpdateSurveyDto } from "./dtos/update.dto";
import { CreateSurveySchema } from "./validators/create.validator";

@Controller("/survey")
export class surveyController {
  private surveyService: SurveyService;
  private httpResponse: HttpResponse;

  constructor() {
    this.surveyService = new SurveyService();
    this.httpResponse = new HttpResponse({
      name: "Survey",
    });
  }

  @Post("", "Create a new survey", CreateSurveyDto, SurveyEntity)
  @ValidateBody(CreateSurveySchema)
  // @ValidateHeaders(userIdValidate)
  async createSurvey(req: Request, res: Response): Promise<void> {
    try {
      console.log(req.body)
      // console.log(req.headers?.["x-user-id"].toString());
      // req.body.userId = req.headers?.['x-user-id'].toString();
      const newServey = await this.surveyService.createSurvey(req.body);
      this.httpResponse.created({
        res,
        data: newServey,
      });
    } catch (error) {
      console.log('herre',error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("", "Get all surveys", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getSurveys(req: Request, res: Response): Promise<void> {
    try {
      // console.log(req.query)
      const result = await this.surveyService.findAllSurveys(
        req.query as Record<string, string>
      );
      if (result.data.length) {
        this.httpResponse.founded({
          res,
          ...result,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: [],
        });
      }
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("/:universalId", "Get one survey", GetSurveyDto, SurveyEntity)
  @ValidateParams(universalIdInParamsValidate)
  async getSurvey(req: Request, res: Response): Promise<void> {
    try {
      const survey = await this.surveyService.findSurveyByUniversalId(
        req.params.universalId
      );
      if (survey) {
        this.httpResponse.founded({
          res,
          data: survey,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: null,
        });
      }
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get(
    "/:surveyId/get-question-by-option-answers",
    "Get questions with options & answers that belong to them by surveyId",
    GetSurveyDto,
    null
  )
  @ValidateParams(surveyIdParamsValidate)
  async getQuestionOptionsAnswersBySurveyId(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const questionAnswerResult =
        await this.surveyService.findQuestionOptionsBySurveyId(
          req.params.surveyId
        );
      if (questionAnswerResult) {
        this.httpResponse.founded({
          res,
          data: questionAnswerResult,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: null,
        });
      }
    } catch (error) {
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Patch("/:surveyId", "update fields", UpdateSurveyDto, SurveyEntity)
  @ValidateParams(surveyIdParamsValidate)
  async updateSurveyBySurveyId(req: Request, res: Response): Promise<void> {
    const surveyId = req.params.surveyId;
    const updatedData = req.body;
    try {
      const updateSurvey = await this.surveyService.updateSurveyByUniversalId(
        surveyId,
        updatedData
      );
      // toDo => check if survey exist or not in validatation later
      if (updateSurvey) {
        this.httpResponse.updated({
          res,
          data: updateSurvey,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: null,
        });
      }
    } catch (error) {
      this.httpResponse.internalServerError({
        res,
      });
    }
  }
}
