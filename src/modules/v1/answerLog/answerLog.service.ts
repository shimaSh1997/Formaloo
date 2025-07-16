import { GItemsRespModel } from "core/global-DTO/response.dto";
import { IoException } from "../../../core/exceptionHandling";
import mainDatabase from "../../../typeorm/mainDatabase";
import { QuestionEntity } from "../question/question.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerLogEntity } from "./answerLog.entity";
import { AnswerLogInput, createAnswerLogListType } from "./dtos/create.dto";
import { typeOfSurvey } from "../surveys/type";
import { RefrenceConnectorEntity } from "../refrenceConnector/refrenceConnector.entity";
import { In, IsNull, Not, Repository } from "typeorm";

export class AnswerLogService {
  private answerLogRepository: Repository<AnswerLogEntity>;
  private surveyRepository: Repository<SurveyEntity>;
  private questionRepository: Repository<QuestionEntity>;
  //TODO check what is wrong with type of questionOption
  private questionOption: any;
  private refrenceConnectorRepository: Repository<RefrenceConnectorEntity>;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.answerLogRepository = dbInstance.getRepository(AnswerLogEntity);
    this.surveyRepository = dbInstance.getRepository(SurveyEntity);
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
    this.questionOption = dbInstance.getRepository(QuestionOptionEntity);
    this.refrenceConnectorRepository = dbInstance.getRepository(
      RefrenceConnectorEntity
    );
  }

  async createAnswerLog(
    createAnswerLogs: AnswerLogInput[]
  ): Promise<AnswerLogEntity[]> {
    try {
      const createdLogs: AnswerLogEntity[] = [];

      for (const createAnswerLog of createAnswerLogs) {
        const { surveyId, questionId, answerOptionId, ...data } =
          createAnswerLog;
        const survey = await this.surveyRepository.findOneBy({
          universalId: surveyId,
        });

        const question = await this.questionRepository.findOneBy({
          universalId: questionId,
        });
        let entityAnswerLog;
        if (
          question.answerType === "TEXT" ||
          question.answerType === "NUMBER" ||
          question.answerType === "DATE"
        ) {
          entityAnswerLog = this.answerLogRepository.create({
            ...data,
            survey,
            question,
          });
          // const save = await this.answerLogRepository.save(
          //   answerLogForTextSample
          // );
          // return save;
        } else {
          const answerOption = await this.questionOption.findOneBy({
            id: answerOptionId,
          });
          entityAnswerLog = await this.answerLogRepository.create({
            ...data,
            survey,
            question,
            answerOption,
          });
          // const save = await this.answerLogRepository.save(
          //   answerLogForOptionalSample
          // );
          // return save;
        }
        createdLogs.push(entityAnswerLog);
      }
      const savedLogs = await this.answerLogRepository.save(createdLogs);
      return savedLogs;
    } catch (error) {
      console.error(error);
      throw new IoException("Failed to create AnswerLog");
    }
  }

  async getAnswererIds(
    surveyId: string
  ): Promise<GItemsRespModel<AnswerLogEntity>> {
    try {
      const survey = await this.surveyRepository.findOneBy({
        universalId: surveyId,
      });
      if (!survey) {
        return {
          data: [],
          success: false,
          message: "Survey not found",
          code: "SURVEY_NOT_FOUND",
        };
      }

      if (survey.type === typeOfSurvey.public) {
        const publicAnswerLogs = await this.answerLogRepository.find({
          where: { survey: { universalId: surveyId } },
          select: ["answererId", "cellphoneNumber"],
        });
        return {
          data: publicAnswerLogs,
          success: true,
          message: "Public AnswerLogs retrieved successfully",
        };
        //change this with join TODO neccessary
      } else {
        const queryResult = await this.answerLogRepository.find({
          where: {
            survey: { universalId: surveyId },
            cellphoneNumber: Not(IsNull()),
          },
          relations: ["refrenceConnector"],
          select: {
            answererId: true,
            cellphoneNumber: true,
            refrenceConnector: {
              firstName: true,
              lastName: true,
            },
          },
        });

        // const privateAnswerLogs = await this.answerLogRepository.find({
        //   where: { survey: { universalId: surveyId } },
        //   select: ["cellphoneNumber"],
        // });

        // console.log("private answerLog:::: ", privateAnswerLogs);

        // const cellphoneNumbers = [
        //   ...new Set(privateAnswerLogs.map((log) => log.cellphoneNumber)),
        // ].filter(Boolean);
        // console.log("cellphoneNumbers", cellphoneNumbers);
        // const refrenceConnector = await this.refrenceConnectorRepository.find({
        //   where: {
        //     cellphoneNumber: In(cellphoneNumbers),
        //     //  surveyId,
        //   },
        //   select: ["cellphoneNumber", "firstName", "lastName"],
        // });

        // const combinedData = privateAnswerLogs.map((log) => {
        //   const refData = refrenceConnector.find(
        //     (ref) => ref.cellphoneNumber === log.cellphoneNumber
        //   );

        //   return {
        //     answererId: log.answererId || "testFromHeader", // From answer-log table
        //     cellphoneNumber: log.cellphoneNumber, // From answer-log table
        //     firstName: refData?.firstName || null, // From refrence-connector
        //     lastName: refData?.lastName || null, // From refrence-connector
        //   };
        // });
        // console.log(combinedData)

        return {
          data: queryResult,
          success: true,
          message: "Private AnswerLogs retrieved successfully",
        };
      }
    } catch (error) {
      console.error("Error fetching answerLogs:", error);
      return {
        data: [],
        success: false,
        message: "Failed to fetch answerIds",
        err: error instanceof Error ? error.message : "Database error",
        code: "ANSWERLOGS_FETCH_ERROR",
      };
    }
  }
}
