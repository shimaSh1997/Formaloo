import { Request, Response } from "express";
import { Controller, Get, Param, Post } from "../../../common/decorators";
import { HttpResponse } from "../../../common/HttpResponse";
import { ValidateBody, ValidateParams, ValidateQuery } from "../../../common/validators";
import { paginationParamsValidation } from "../../../common/validators/paginationParams.validator";
import { universalIdInParamsValidate } from "../../../common/validators/getByUniversalId.validator";
import { QuestionService } from "./question.service";
import { CreateQuestionDto } from "./dtos/create.dto";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionSchema } from "./validators/create.validator";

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
      console.log('body::: ', req.body)
      // req.body.creatorId = req.headers?.['x-user-id'].toString();
      const newQuestion = await this.questionService.createQuestion(req.body);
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
    try {
      // console.log(req.query)
      const result = await this.questionService.findAllQuestions(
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
