import { Request, Response } from "express";
import { Controller, Get, Param, Post } from "../../../common/decorators";
import { HttpResponse } from "../../../common/HttpResponse";
import {
  ValidateBody,
  ValidateParams,
  ValidateQuery,
} from "../../../common/validators";
import { paginationParamsValidation } from "../../../common/validators/paginationParams.validator";
import { universalIdInParamsValidate } from "../../../common/validators/getByUniversalId.validator";
import {QuestionService } from "./question.service";
import { CreateQuestionDto, CreateQuestionType } from "./dtos/create.dto";
import { QuestionEntity } from "./question.entity";
import {
  CreateQuestionSchema,
} from "./validators/create.validator";
import { SurveyEntity } from "../surveys/survey.entity";
import { HttpException } from "../../../common/exceptionHandling";

@Controller("/question")
export class questionController {
  private questionService: QuestionService;
  private httpResponse: HttpResponse;

  constructor() {
    this.questionService = new QuestionService();
    this.httpResponse = new HttpResponse({
      name: "Question",
    });
  }

  @Post("", "Create a new question", CreateQuestionDto, QuestionEntity)
  @ValidateBody(CreateQuestionSchema)
  async createQuestion(req: Request, res: Response): Promise<void> {
    try {
      const body: CreateQuestionType = req.body;
      // req.body.creatorId = req.headers?.['x-user-id'].toString();
      const newQuestion = await this.questionService.createQuestion(body);
      this.httpResponse.created({
        res,
        data: newQuestion,
      });
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("", "Get all questions", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getQuestions(req: Request, res: Response): Promise<void> {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    try {
      const { data, total } = await this.questionService.findAllQuestions(
        page,
        limit
      );
      if (data.length) {
        return this.httpResponse.founded({
          res,
          data: data,
          pagination: {
            page: page,
            limit: limit,
            items: total,
            pages: Math.ceil(total / limit),
          },
        });
      } else {
        return this.httpResponse.notFound({
          res,
          data: [],
        });
      }
    } catch (error) {
      if (error instanceof HttpException) {
        return this.httpResponse.internalServerError({
          res,
          message: error.message,
          status: error.status,
        });
      }
      return this.httpResponse.internalServerError({
        res,
        message: "An unexpected error occurred",
        status: 400,
      });
    }
  }

  @Get("/:universalId", "Get one question", null, null)
  @ValidateParams(universalIdInParamsValidate)
  async getQuestion(req: Request, res: Response): Promise<void> {
    try {
      const question = await this.questionService.findQuestionByUniversalId(
        req.params.universalId
      );
      if (question) {
        this.httpResponse.founded({
          res,
          data: question,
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
