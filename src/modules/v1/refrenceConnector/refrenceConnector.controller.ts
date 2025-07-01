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
import { getUsers } from "../utils/callApi";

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

  @Post(
    "",
    "Create a new refrence Connector",
    CreateRefrenceConnectorDto,
    RefrenceConnectorEntity
  )
  //   @ValidateBody(CreateSurveySchema)
  // @ValidateHeaders(userIdValidate)
  async createRefrenceConnector(req: Request, res: Response): Promise<void> {
    try {
      console.log(req.body);
      // console.log(req.headers?.["x-user-id"].toString());
      // req.body.userId = req.headers?.['x-user-id'].toString();
      const queryData = { ...req.query };
      const userData = await getUsers(queryData);

      


      const newRefrenceConnector =
        await this.refrenceConnectorService.createRefrenceConnector(req.body);
      this.httpResponse.created({
        res,
        data: newRefrenceConnector.data,
      });
    } catch (error) {
      console.log("herre", error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("", "Get all users", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getSurveys(req: Request, res: Response): Promise<void> {
    // const page = parseInt(req.query.page as string) || 1;
    // const limit = parseInt(req.query.limit as string) || 10;
    // const { size, "roles[]": roles, gender, statuses, name } = req.query;
    try {
      // const parsedRoles = Array.isArray(roles) ? roles : roles ? [roles] : [];
      // const parsedStatuses = Array.isArray(statuses)
      //   ? statuses
      //   : statuses
      //     ? [statuses]
      //     : [];
      const queryData = { ...req.query };
      console.log("queryDtaaaa:::", queryData);
      // Convert roles[]=a,b,c into roles=a,b,c

      const result = await getUsers(queryData);
      const newPagination = result?.data.pagination;
      console.log("newPagination::: ", newPagination);
      const oldPagination = {
        page: newPagination.page,
        limit: newPagination.pageSize,
        items: newPagination.totalPages,
        pages: Math.ceil(newPagination.totalPages / newPagination.limit),
      };
      console.log("resulttt::: ", result.data.users);

      if (result) {
        this.httpResponse.founded({
          res,
          data: result.data.users,
          pagination: oldPagination,
          message: result.message,
        });
      }
      this.httpResponse.internalServerError({
        res,
        message: result.message,
      });
      return;
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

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
