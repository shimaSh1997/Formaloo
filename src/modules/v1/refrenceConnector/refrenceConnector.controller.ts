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
import { CreateRefrenceConnectorSchema } from "./validators/create.validator";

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
  @ValidateBody(CreateRefrenceConnectorSchema)
  // @ValidateHeaders(userIdValidate)
  async createRefrenceConnector(req: Request, res: Response): Promise<void> {
    try {
      const result =
        await this.refrenceConnectorService.createRefrenceConnector(req.body);

      if (result.success) {
        this.httpResponse.created({
          res,
          data: result.data,
          message: result.message,
        });
      } else {
        this.httpResponse.internalServerError({
          res,
          message: result.message,
        });
      }
    } catch (error) {
      console.error("Unexpected error in createRefrenceConnector:", error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }

  @Get("", "Get all users from gateway with filters", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const queryData = { ...req.query };
      console.log("queryDtaaaa:::", queryData);
      // Convert roles[]=a,b,c into roles=a,b,c

      const result = await getUsers(queryData);
      console.log(result);
      const newPagination = result?.data?.pagination;

      const totalItems =
        Number(newPagination.items) || Number(newPagination.totalPages) || 0;
      const limit =
        Number(newPagination.limit) || Number(newPagination.pageSize) || 20;
      const totalPages = Math.ceil(totalItems / limit);

      const oldPagination = {
        page: Number(newPagination.page) || 1,
        limit: limit,
        items: totalItems,
        pages: totalPages,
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

  @Get("/user-survey", "Get users of survey", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getUsersOfSurvey(req: Request, res: Response): Promise<void> {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const surveyId = req.params.surveyId;
    try {
      const result = await this.refrenceConnectorService.findUsersOfSurvey(
        page,
        limit,
        surveyId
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
}
