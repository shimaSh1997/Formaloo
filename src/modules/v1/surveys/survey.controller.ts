import { Request, Response } from "express";
import { Controller, Delete, Get, Patch, Post } from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";
import { SurveyService } from "./survey.service";
import { CreateSurveyDto } from "./dtos/create.dto";
import { SurveyEntity } from "./survey.entity";
import {
  ValidateBody,
  ValidateParams,
  ValidateQuery,
} from "../../../core/validators";
import { paginationParamsValidation } from "../../../core/validators/paginationParams.validator";
import { GetSurveyDto } from "./dtos/get.dto";
import { surveyIdParamsValidate } from "./validators/getBySurveyId.validator";
import { CreateSurveySchema } from "./validators/create.validator";
import { UpdateSurveyDto } from "./dtos/update.dto";
import { surveyIdInParamsValidate } from "./validators/params.validate";
import { GetUserIdDto } from "./dtos/getUserId.dto";
import { userIdValidate } from "./validators/header.validator";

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
      console.log(req.body);
      // console.log(req.headers?.["x-user-id"].toString());
      // req.body.userId = req.headers?.['x-user-id'].toString();
      const newServey = await this.surveyService.createSurvey(req.body);
      this.httpResponse.created({
        res,
        data: newServey.data,
      });
    } catch (error) {
      console.log("herre", error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("", "Get all surveys", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getSurveys(req: Request, res: Response): Promise<void> {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    try {
      // console.log(req.query)
      const result = await this.surveyService.findAllSurveys(page, limit);
      if (!result.success) {
        this.httpResponse.internalServerError({
          res,
          message: result.message,
          err: result.err,
          code: result.code,
          status: result.status,
        });
        return;
      }
      this.httpResponse.founded({
        res,
        data: result.data,
        pagination: result.pagination,
        message: result.message,
      });
    } catch (error) {
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("/:universalId", "Get one survey", GetSurveyDto, SurveyEntity)
  @ValidateParams(surveyIdParamsValidate)
  async getSurvey(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.surveyService.findSurveyByUniversalId(
        req.params.universalId
      );
      if (!result.success) {
        this.httpResponse.internalServerError({
          res,
          message: result.message,
          err: result.err,
          code: result.code,
          status: result.status,
        });
        return;
      } else {
        this.httpResponse.item({
          res,
          data: result.data,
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
        this.httpResponse.item({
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

  //Get questions with options without Answers that belong to them
  @Get(
    "/:surveyId/question-without-answers",
    "Get questions options without answers that belong to them by surveyId",
    GetSurveyDto,
    null
  )
  @ValidateParams(surveyIdParamsValidate)
  async getQuestionOptionsBySurveyId(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const questionWithoutAnswerResult =
        await this.surveyService.findQuestionWithoutAnswerBySurveyId(
          req.params.surveyId
        );
      if (questionWithoutAnswerResult) {
        this.httpResponse.item({
          res,
          data: questionWithoutAnswerResult,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: null,
        });
      }
    } catch (error) {
      console.error("error in get question options without answers", error);
    }
  }

  //Get questions with options with Answers that belong to them by userId and surveyId
  @Get(
    "/:surveyId/question-answers/:userId/user",
    "Get questions options with answers that belong to them by surveyId and userId",
    GetUserIdDto,
    null
  )
  @ValidateParams(userIdValidate)
  @ValidateParams(surveyIdParamsValidate)
  async getQuestionAnswersByUserId(req: Request, res: Response): Promise<void> {
    try {
      console.log("userId", req.params.userId);
      const questionWithoutAnswerResult =
        await this.surveyService.findQuestionAnswerByUserId(
          req.params.surveyId,
          req.params.userId
        );
      if (questionWithoutAnswerResult) {
        this.httpResponse.item({
          res,
          data: questionWithoutAnswerResult,
        });
      } else {
        this.httpResponse.notFound({
          res,
          data: null,
        });
      }
    } catch (error) {
      console.error("error in get question options with answers", error);
    }
  }

  @Patch("/:surveyId", "update fields", UpdateSurveyDto, SurveyEntity)
  @ValidateParams(surveyIdInParamsValidate)
  // @ValidateBody(patchSurveyValidator)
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
        this.httpResponse.item({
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
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }
  @Delete("/:surveyId", "delete survey", null, null)
  @ValidateParams(surveyIdParamsValidate)
  async deleteSurveyByUniversalId(req: Request, res: Response): Promise<void> {
    const surveyId = req.params.surveyId;
    try {
      const deleteSurvey =
        await this.surveyService.deleteSurveyByUniversalId(surveyId);
      // toDo => check if survey exist or not in validatation later
      if (deleteSurvey) {
        this.httpResponse.item({
          res,
          data: deleteSurvey,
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
}
