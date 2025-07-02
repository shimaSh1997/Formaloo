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
import { v4 as uuidv4 } from "uuid";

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
  // @ValidateBody(CreateSurveySchema)
  // @ValidateHeaders(userIdValidate)
  async createRefrenceConnector(req: Request, res: Response): Promise<void> {
    try {
      const queryData = req.body.url;
      const params = new URLSearchParams(queryData);
      const result = {};
      for (const [key, value] of params.entries()) {
        result[key] = value;
      }
      const userData = await getUsers(result);

      const filteredUsers = userData.data.users.filter(
        (user) => !req.body.exclusive.includes(user.userId)
      );

      const newRefrenceConnector = filteredUsers.map((item) =>
        this.refrenceConnectorService.createRefrenceConnector({
          surveyId: req.body.surveyId,
          cellphoneNumber: item.cellPhone,
          target: req.body.target,
          targetId: req.body.targetId,
          generatedUUID: uuidv4(), // <--- explicitly assign here i should do it because i have to :/ i want generate with hook but randomely it didnt work
        })
      );
      const newRefrenceConnectors = await Promise.all(newRefrenceConnector);

      this.httpResponse.created({
        res,
        data: newRefrenceConnectors,
      });
    } catch (error) {
      console.log("herre", error);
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

  @Get("", "Get users of survey", null, null)
  @ValidateQuery(paginationParamsValidation)
  async getUsersOfSurvey(req: Request, res: Response): Promise<void> {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    try {
      const surveyId = req.params.surveyId;
      // this.refrenceConnectorService.findUsersOfSurvey(page, limit, surveyId);

      // if (result) {
      //   this.httpResponse.founded({
      //     res,
      //     data: result.data.users,
      //     pagination: oldPagination,
      //     message: result.message,
      //   });
      // }
      // this.httpResponse.internalServerError({
      //   res,
      //   message: result.message,
      // });
      return;
    } catch (error) {
      console.log(error);
      this.httpResponse.internalServerError({
        res,
      });
    }
  }
}
