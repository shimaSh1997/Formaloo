import { Request, Response } from "express";
import { Controller, Get, Post } from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";

import { AnswerLogService } from "./answerLog.service";
import {
  AnswerLogInput,
  createAnswerLogListDto,
  createAnswerLogListType,
} from "./dtos/create.dto";
import { AnswerLogEntity } from "./answerLog.entity";
import { ValidateBody, ValidateParams } from "../../../core/validators";
import { IoException } from "../../../core/exceptionHandling";
import { answerLogListWrappedSchema } from "./validators/create.validator";
import { SurveyService } from "../surveys/survey.service";
import { v4 as uuidv4 } from "uuid";
import { surveyIdParamsValidate } from "../surveys/validators/getBySurveyId.validator";

@Controller("/answer-log")
export class answerLogController {
  private answerLogService: AnswerLogService;
  private surveyService: SurveyService;
  private httpResponse: HttpResponse;

  constructor() {
    this.answerLogService = new AnswerLogService();
    this.surveyService = new SurveyService();
    this.httpResponse = new HttpResponse({
      name: "AnswerLog",
    });
  }

  // TODO => get list of objects for creating answerLog
  @Post("", "Create a new answerLog", createAnswerLogListDto, AnswerLogEntity)
  @ValidateBody(answerLogListWrappedSchema)
  async createAnswerLog(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.headers?.["x-user-id"];

      const body: createAnswerLogListType = req.body;
      const surveyId = req.body.surveyId;
      const survey = await this.surveyService.findSurveyByUniversalId(surveyId);
      console.log("log survey::: ", survey.data["type"]);
      if (survey.data["type"] === "PERSONAL") {
        const answersWithMetadataPrivate: AnswerLogInput[] = body.answers.map(
          (answer) => ({
            questionId: answer.questionId,
            answerOptionId: answer.answerOptionId ?? null,
            answerText: answer.answerText ?? null,
            surveyId: body.surveyId,
            cellphoneNumber: body.cellphoneNumber,
            //from header for private survey
            answererId:
              typeof userId === "string"
                ? userId
                : "d20538ce-2840-4475-b776-efa946de8e63",
          })
        );
        const newAnswerLogPrivate = await this.answerLogService.createAnswerLog(
          answersWithMetadataPrivate
        );
        this.httpResponse.created({
          res,
          data: newAnswerLogPrivate,
        });
      }
      // survey type is public
      else {
        const answersWithMetadataPublic: AnswerLogInput[] = body.answers.map(
          (answer) => ({
            questionId: answer.questionId,
            answerOptionId: answer.answerOptionId ?? null,
            answerText: answer.answerText ?? null,
            surveyId: body.surveyId,
            //from header for private survey
            answererId: uuidv4(),
          })
        );
        const newAnswerLogPublic = await this.answerLogService.createAnswerLog(
          answersWithMetadataPublic
        );
        this.httpResponse.created({
          res,
          data: newAnswerLogPublic,
        });
      }
    } catch (error) {
      if (error instanceof IoException) {
        return this.httpResponse.internalServerError({
          res,
          message: error.message,
        });
      }
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get(
    "/:surveyId",
    "Get all answererId for personal and public user",
    null,
    null
  )
  @ValidateParams(surveyIdParamsValidate)
  async getAnswererIds(req: Request, res: Response): Promise<void> {
    try {
      const surveyId = req.params.surveyId;
      const result = await this.answerLogService.getAnswererIds(surveyId);
      if (!result.data) {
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
        message: result.message,
      });
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  //   @Get(
  //   "/:surveyId",
  //   "Get answerLog data for user",
  //   null,
  //   null
  // )
  // async getAnswerForUser(req: Request, res: Response): Promise<void> {
  //   try {
  //     const surveyId = req.params.surveyId;
  //     const result = await this.answerLogService.getAnswererIds(surveyId);
  //     if (!result.data) {
  //       this.httpResponse.internalServerError({
  //         res,
  //         message: result.message,
  //         err: result.err,
  //         code: result.code,
  //         status: result.status,
  //       });
  //       return;
  //     }
  //     this.httpResponse.founded({
  //       res,
  //       data: result.data,
  //       message: result.message,
  //     });
  //   } catch (error) {
  //     console.log(error);
  //     this.httpResponse.internalServerError({
  //       res,
  //     });
  //   }

  // }

  //   @Get("", "Get all questions", null, null)
  //   @ValidateQuery(paginationParamsValidation)
  //   async getQuestions(req: Request, res: Response): Promise<void> {
  //     const page = parseInt(req.query.page as string) || 1;
  //     const limit = parseInt(req.query.limit as string) || 10;
  //     try {
  //       const { data, total } = await this.questionService.findAllQuestions(
  //         page,
  //         limit
  //       );
  //       if (data.length) {
  //         return this.httpResponse.founded({
  //           res,
  //           data: data,
  //           pagination: {
  //             page: page,
  //             limit: limit,
  //             items: total,
  //             pages: Math.ceil(total / limit),
  //           },
  //         });
  //       } else {
  //         return this.httpResponse.notFound({
  //           res,
  //           data: [],
  //         });
  //       }
  //     } catch (error) {
  //       if (error instanceof IoException) {
  //         return this.httpResponse.internalServerError({
  //           res,
  //           message: error.message,
  //           status: error.status,
  //         });
  //       }
  //       return this.httpResponse.internalServerError({
  //         res,
  //         message: "An unexpected error occurred",
  //         status: 400,
  //       });
  //     }
  //   }

  //   @Get("/:universalId", "Get one question", null, null)
  //   @ValidateParams(universalIdInParamsValidate)
  //   async getQuestion(req: Request, res: Response): Promise<void> {
  //     try {
  //       const question = await this.questionService.findQuestionByUniversalId(
  //         req.params.universalId
  //       );
  //       if (question) {
  //         this.httpResponse.founded({
  //           res,
  //           data: question,
  //         });
  //       } else {
  //         this.httpResponse.notFound({
  //           res,
  //           data: null,
  //         });
  //       }
  //     } catch (error) {
  //       console.log(error);
  //       this.httpResponse.internalServerError({
  //         res,
  //       });
  //     }
  //   }
}
