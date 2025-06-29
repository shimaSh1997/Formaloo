import { Request, Response } from "express";
import { Controller, Delete, Get, Patch, Post } from "../../../core/decorators";
import { HttpResponse } from "../../../core/HttpResponse";
import {
  ValidateBody,
  ValidateParams,
  ValidateQuery,
} from "../../../core/validators";
import { paginationParamsValidation } from "../../../core/validators/paginationParams.validator";
import { RefrenceConnectorService } from "./refrenceConnector.service";
import { CreateRefrenceConnectorDto } from "./dtos/create.dto";
import { RefrenceConnectorEntity } from "./refrenceConnector.entity";


@Controller("/refrence-connector")
export class refrenceConnectorController {
  private refrenceConnectorService: RefrenceConnectorService;
  private httpResponse: HttpResponse;

  constructor() {
    this.refrenceConnectorService = new RefrenceConnectorService();
    this.httpResponse = new HttpResponse({
      name: "RefrenceConnector",
    });
  }

//   @Post("", "Create a new refrence Connector", CreateRefrenceConnectorDto, RefrenceConnectorEntity)
// //   @ValidateBody(CreateSurveySchema)
//   // @ValidateHeaders(userIdValidate)
//   async createRefrenceConnector(req: Request, res: Response): Promise<void> {
//     try {
//       console.log(req.body);
//       // console.log(req.headers?.["x-user-id"].toString());
//       // req.body.userId = req.headers?.['x-user-id'].toString();
//       const newRefrenceConnector = await this.refrenceConnectorService.createRefrenceConnector(req.body);
//       this.httpResponse.created({
//         res,
//         data: newRefrenceConnector.data,
//       });
//     } catch (error) {
//       console.log("herre", error);
//       this.httpResponse.internalServerError({
//         res,
//       });
//     }
//   }

//   @Get("", "Get all surveys", null, null)
//   @ValidateQuery(paginationParamsValidation)
//   async getSurveys(req: Request, res: Response): Promise<void> {
//     const page = parseInt(req.query.page as string) || 1;
//     const limit = parseInt(req.query.limit as string) || 10;
//     try {
//       // console.log(req.query)
//       const result = await this.surveyService.findAllSurveys(page, limit);
//       if (!result.success) {
//         this.httpResponse.internalServerError({
//           res,
//           message: result.message,
//           err: result.err,
//           code: result.code,
//           status: result.status,
//         });
//         return;
//       }
//       this.httpResponse.founded({
//         res,
//         data: result.data,
//         pagination: result.pagination,
//         message: result.message,
//       });
//     } catch (error) {
//       this.httpResponse.internalServerError({
//         res,
//       });
//     }
//   }


}
