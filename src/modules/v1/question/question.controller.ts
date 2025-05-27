import { Request, Response } from "express";
import { Controller, Get, Patch, Post } from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";
import {
  ValidateBody,
  ValidateParams,
  ValidateQuery,
} from "../../../core/validators";
import { paginationParamsValidation } from "../../../core/validators/paginationParams.validator";
import { QuestionService } from "./question.service";
import { CreateQuestionDto, CreateQuestionType } from "./dtos/create.dto";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionSchema } from "./validators/create.validator";
import { questionIdInParamsValidate } from "./validators/params.validator";
import { UpdateQuestionDto } from "./dtos/update.dto";
import { patchQuestionValidator } from "./validators/update.validator";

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
      const result = await this.questionService.findAllQuestions(page, limit);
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
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("/:universalId", "Get one question", null, null)
  @ValidateParams(questionIdInParamsValidate)
  async getQuestion(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.questionService.findQuestionByUniversalId(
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

  
    @Patch("/:questionId", "update fields in question", UpdateQuestionDto, QuestionEntity)
    @ValidateParams(questionIdInParamsValidate)
    @ValidateBody(patchQuestionValidator)
    async updateQuestioByQuestionId(req: Request, res: Response): Promise<void> {
      const questionId = req.params.questionId;
      const updatedData = req.body;
      try {
        const updateQuestion = await this.questionService.updateQuestionByUniversalId(
          questionId,
          updatedData
        );
        // toDo => check if Question exist or not in validatation later
        if (updateQuestion) {
          this.httpResponse.item({
            res,
            data: updateQuestion,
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
    // @Delete("/:surveyId", "delete survey", null, null)
    // @ValidateParams(surveyIdParamsValidate)
    // async deleteSurveyByUniversalId(req: Request, res: Response): Promise<void> {
    //   const surveyId = req.params.surveyId;
    //   try {
    //     const deleteSurvey =
    //       await this.surveyService.deleteSurveyByUniversalId(surveyId);
    //     // toDo => check if survey exist or not in validatation later
    //     if (deleteSurvey) {
    //       this.httpResponse.item({
    //         res,
    //         data: deleteSurvey,
    //       });
    //     } else {
    //       this.httpResponse.notFound({
    //         res,
    //         data: null,
    //       });
    //     }
    //   } catch (error) {
    //     console.log(error);
    //     this.httpResponse.internalServerError({
    //       res,
    //     });
    //   }
    // }
}
