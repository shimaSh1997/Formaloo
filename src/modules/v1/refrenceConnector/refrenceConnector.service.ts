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
    createRefrenceConnector: CreateRefrenceConnectorType
  ): Promise<GInsertRespModel<RefrenceConnectorEntity[]>> {
    try {
      const savedConnectors = await Promise.all(
        createRefrenceConnector.cellphoneNumber.map((contactNumber) => {
          const connector = this.refrenceConnectorRepository.create({
            ...createRefrenceConnector,
            cellphoneNumber: contactNumber,
          });
          return this.refrenceConnectorRepository.save(connector);
        })
      );

      return {
        data: savedConnectors,
        created: true,
        success: true,
        // message: "Survey created successfully", optional
      };
    } catch (error) {
      console.error("Error creating refrence Connector:", error);

      return {
        data: {},
        created: false,
        success: false,
        err:
          error instanceof Error ? error.message : "Database operation failed",
        code: "REFRENCE_CONNECTOR_CREATE_ERROR",
        status: 500,
        message: "Failed to create refrence connector",
      };
    }
  }

  //   async findAllSurveys(
  //     page: number = 1,
  //     limit: number = 10
  //   ): Promise<GItemsRespModel<SurveyEntity>> {
  //     try {
  //       //for test catch error
  //       // throw new Error("Mocked DB error");

  //       const [data, total] = await this.surveyRepository.findAndCount({
  //         skip: (page - 1) * limit,
  //         take: limit,
  //       });
  //       const pages = Math.ceil(total / limit);

  //       return {
  //         data,
  //         success: true,
  //         message: "Surveys retrieved successfully",
  //         pagination: {
  //           page,
  //           limit,
  //           items: total,
  //           pages,
  //         },
  //       };
  //     } catch (error) {
  //       // console.error("Error fetching surveys:", error);
  //       return {
  //         data: [],
  //         success: false,
  //         message: "Failed to fetch surveys",
  //         err: error instanceof Error ? error.message : "Database error",
  //         code: "SURVEYS_FETCH_ERROR",
  //       };
  //     }
  //   }
}
