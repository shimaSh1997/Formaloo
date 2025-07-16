import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../core/pagination";
import { QueryGenerator } from "../../../core/processQueryParams";
import { Repository } from "typeorm";
import { IoException } from "../../../core/exceptionHandling";
import {
  GInsertRespModel,
  GItemRespModel,
  GItemsRespModel,
} from "core/global-DTO/response.dto";
import { QuestionEntity } from "../question/question.entity";
import { RefrenceConnectorEntity } from "./refrenceConnector.entity";
import { CreateRefrenceConnectorType } from "./dtos/create.dto";
import { getUsers } from "../utils/callApi";
import { v4 as uuidv4 } from "uuid";

export class RefrenceConnectorService {
  private refrenceConnectorRepository: Repository<RefrenceConnectorEntity>;

  constructor() {
    this.refrenceConnectorRepository =
      null as unknown as Repository<RefrenceConnectorEntity>;

    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.refrenceConnectorRepository = dbInstance.getRepository(
      RefrenceConnectorEntity
    );
  }

  async createRefrenceConnector(
    payload: any
  ): Promise<
    GInsertRespModel<RefrenceConnectorEntity | RefrenceConnectorEntity[]>
  > {
    try {
      if (payload.name || payload.family) {
        const connectorData = {
          surveyId: payload.surveyId,
          cellphoneNumber: payload.cellPhone,
          target: payload.target,
          targetId: payload.targetId,
          generatedUUID: uuidv4(), // <--- explicitly assign here i should do it because i have to :/ i want generate with hook but randomely it didnt work
          firstName: payload.name,
          lastName: payload.family,
        };

        const connector =
          await this.refrenceConnectorRepository.save(connectorData);

        return {
          data: connector,
          created: true,
          success: true,
          message: "Reference connector created successfully",
        };
      } else {
        const params = new URLSearchParams(payload.url);
        const result = {};
        for (const [key, value] of params.entries()) {
          result[key] = value;
        }
        const userData = await getUsers(result);

        const filteredUsers = userData.data.users.filter(
          (user) => !payload.exclusive.includes(user.userId)
        );

        const connectorPromises = filteredUsers.map((item) =>
          this.refrenceConnectorRepository.save({
            surveyId: payload.surveyId,
            cellphoneNumber: item.cellPhone,
            target: payload.target,
            targetId: payload.targetId,
            generatedUUID: uuidv4(), // <--- explicitly assign here i should do it because i have to :/ i want generate with hook but randomely it didnt work
            firstName: item.name,
            lastName: item.family,
          })
        );
        const connectors = await Promise.all(connectorPromises);
        return {
          data: connectors,
          created: true,
          success: true,
          message: "Multiple reference connectors created successfully",
        };
      }
    } catch (error) {
      console.error("Error creating refrence Connector:", error);
      return {
        data: {},
        created: false,
        success: false,
        err:
          error instanceof Error ? error.message : "Database operation failed",
        code: "REFRENCE_CONNECTOR_CREATE_ERROR",
        message: "Failed to create refrence connector",
      };
    }
  }

  async findUsersOfSurvey(
    page: number = 1,
    limit: number = 10,
    surveyId: string
  ): Promise<GItemsRespModel<RefrenceConnectorEntity>> {
    try {
      // const surveyUser = await this.refrenceConnectorRepository.find({
      //   where: { surveyId },
      // });
      // console.log("surveyRow:: ", surveyUser);

      const [data, total] = await this.refrenceConnectorRepository.findAndCount(
        {
          where: {
            surveyId: surveyId,
          },
          skip: (page - 1) * limit,
          take: limit,
        }
      );
      const pages = Math.ceil(total / limit);

      return {
        data,
        success: true,
        message: "survey of user retrieved successfully",
        pagination: {
          page,
          limit,
          items: total,
          pages,
        },
      };
    } catch (error) {
      // console.error("Error fetching surveys:", error);
      return {
        data: [],
        success: false,
        message: "Failed to fetch user surveys",
        err: error instanceof Error ? error.message : "Database error",
        code: "SURVEYS_FETCH_ERROR",
      };
    }
  }
}
