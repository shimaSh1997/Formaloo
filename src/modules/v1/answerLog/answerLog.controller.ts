import { Request, Response } from "express";
import { Controller, Get, Param, Post } from "../../../common/decorators";
import { HttpResponse } from "../../../common/HttpResponse";

import { AnswerLogService } from "./answerLog.service";
import { CreateAnswerLogDto } from "./dtos/create.dto";
import { AnswerLogEntity } from "./answerLog.entity";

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

  @Post("", "Create a new answerLog", CreateAnswerLogDto, AnswerLogEntity)
//   @ValidateBody(CreateQuestionSchema)
  async createAnswerLog(req: Request, res: Response): Promise<void> {
    try {
      const newAnswerLog = await this.answerLogService.createAnswerLog(req.body);
      this.httpResponse.created({
        res,
        data: newAnswerLog,
      });
    } catch (error) {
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
//       if (error instanceof HttpException) {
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
