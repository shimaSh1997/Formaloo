import { Request, Response } from "express";
import { Controller, Post } from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";

import { AnswerLogService } from "./answerLog.service";
import {
  createAnswerLogListDto,
  createAnswerLogListType,
} from "./dtos/create.dto";
import { AnswerLogEntity } from "./answerLog.entity";
import { ValidateBody } from "../../../core/validators";
import { IoException } from "../../../core/exceptionHandling";
import { answerLogListWrappedSchema } from "./validators/create.validator";

@Controller("/answer-log")
export class answerLogController {
  private answerLogService: AnswerLogService;
  private httpResponse: HttpResponse;

  constructor() {
    this.answerLogService = new AnswerLogService();
    this.httpResponse = new HttpResponse({
      name: "AnswerLog",
    });
  }

  // TODO => get list of objects for creating answerLog
  @Post("", "Create a new answerLog", createAnswerLogListDto, AnswerLogEntity)
  @ValidateBody(answerLogListWrappedSchema)
  async createAnswerLog(req: Request, res: Response): Promise<void> {
    try {
      const userId =
        req.headers?.["x-user-id"] || "a869bf90-c43d-4a7b-9865-c30943e9ff81";
      const creatorId = typeof userId === "string" ? userId : undefined;

      // if (!creatorId) {
      //   return this.httpResponse.badRequest(
      //     res,
      //     "headerValidation",
      //     {
      //       header: {
      //         "x-user-id": "User ID is required in the request headers.",
      //       },
      //     },
      //     400
      //   );
      // }
      const body: createAnswerLogListType = req.body;

      const answersWithCreator = body.answers.map((answer) => ({
        ...answer,
        creatorId,
      }));
      console.log("answersWithCreator::: ", answersWithCreator);

      // console.log("body in answerLog::: ", body);
      const newAnswerLog =
        await this.answerLogService.createAnswerLog(answersWithCreator);
      this.httpResponse.created({
        res,
        data: newAnswerLog,
      });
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
