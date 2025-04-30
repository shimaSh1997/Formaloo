import { Request, Response } from "express";
import { Controller, Get, Param, Post } from "../../../common/decorators";
import { HttpResponse } from "../../../common/HttpResponse";
import { QuestionOptionEntity } from "./questionOption.entity";
import { QuestionOptionService } from "./questionOption.service";
import { CreateQuestionOptionDto } from "./dtos/create.dto";

@Controller("/question-option")
export class questionOptionController {
  private questionService: QuestionOptionService;
  private httpResponse: HttpResponse;

  constructor() {
    this.questionService = new QuestionOptionService();
    this.httpResponse = new HttpResponse({
      name: "QuestionOption",
    });
  }

//   @Post(
//     "",
//     "Create a new question option",
//     CreateQuestionOptionDto,
//     QuestionOptionEntity
//   )
//   // @ValidateBody(createFlowSchema)
//   async createQuestionOption(req: Request, res: Response): Promise<void> {
//     try {
//       // req.body.creatorId = req.headers?.['x-user-id'].toString();
//       const newQuestionOption = await this.questionService.createQuestionOption(
//         req.body
//       );
//       this.httpResponse.created({
//         res,
//         data: newQuestionOption,
//       });
//     } catch (error) {
//       console.log(error);
//       this.httpResponse.internalServerError({
//         res,
//       });
//     }
//   }
}
