import mainDatabase from "../../../typeorm/mainDatabase";
import { SurveyEntity } from "./survey.entity";
import { CreateSurveyType } from "./dtos/create.dto";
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

export class SurveyService {
  private surveyRepository: Repository<SurveyEntity>;
  private questionRepository: Repository<QuestionEntity>;

  constructor() {
    this.surveyRepository = null as unknown as Repository<SurveyEntity>;
    this.questionRepository = null as unknown as Repository<QuestionEntity>;

    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.surveyRepository = dbInstance.getRepository(SurveyEntity);
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
  }

  async createSurvey(
    createSurvey: CreateSurveyType
  ): Promise<GInsertRespModel<SurveyEntity>> {
    try {
      const survey = this.surveyRepository.create(createSurvey);
      const savedSurvey = await this.surveyRepository.save(survey);
      return {
        data: savedSurvey,
        created: true,
        success: true,
        // message: "Survey created successfully", optional
      };
    } catch (error) {
      console.error("Error creating survey:", error);

      return {
        data: {},
        created: false,
        success: false,
        err:
          error instanceof Error ? error.message : "Database operation failed",
        code: "SURVEY_CREATE_ERROR",
        status: 500,
        message: "Failed to create survey",
      };
    }
  }

  async findAllSurveys(
    page: number = 1,
    limit: number = 10
  ): Promise<GItemsRespModel<SurveyEntity>> {
    try {
      //for test catch error
      // throw new Error("Mocked DB error");

      const [data, total] = await this.surveyRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
      });
      const pages = Math.ceil(total / limit);

      return {
        data,
        success: true,
        message: "Surveys retrieved successfully",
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
        message: "Failed to fetch surveys",
        err: error instanceof Error ? error.message : "Database error",
        code: "SURVEYS_FETCH_ERROR",
      };
    }
  }

  async findSurveyByUniversalId(
    universalId: string
  ): Promise<GItemRespModel<SurveyEntity | null>> {
    try {
      const survey = await this.surveyRepository.findOne({
        where: { universalId: universalId },
      });
      return {
        data: survey,
        success: true,
        message: "Survey retrieved successfully",
      };
    } catch (error) {
      // console.error("Error fetching surveys:", error);
      return {
        data: [],
        success: false,
        // message: "Failed to fetch survey",
        err: error instanceof Error ? error.message : "Database error",
        code: "SURVEY_FETCH_ERROR",
      };
    }
  }

  async findQuestionOptionsBySurveyId(surveyId: string): Promise<any[] | null> {
    try {
      // TODO => instead of leftJoin using eager in entities for refactoring later
      const query = await this.questionRepository
        .createQueryBuilder("question")
        .leftJoinAndSelect("question.options", "option")
        .leftJoinAndSelect("question.answerLogs", "answerLog")
        .leftJoinAndSelect("question.textConstraint", "textConstraint")
        .leftJoinAndSelect("question.numberConstraint", "numberConstraint")
        .leftJoinAndSelect(
          "question.multipleChoiceConstraint",
          "multipleChoiceConstraint"
        )
        .leftJoinAndSelect("answerLog.answerOption", "answerOption")
        .innerJoin("question.survey", "survey")
        .where("survey.universalId = :surveyId", { surveyId })
        .getMany();
      // console.log(query);
      // return query;
      return query.map((item) => {
        const { id, createdAt, ...cleanedTextConstraint } =
          item.textConstraint || {};
        const {
          id: _id,
          createdAt: _createdAt,
          ...cleanedNumberConstraint
        } = item.numberConstraint || {};

        return {
          ...item,
          options: item.options?.map((opt) => opt.textOption) || [],
          maxSelectedOptions: item.multipleChoiceConstraint
            ? item.multipleChoiceConstraint.maxSelectedOption
            : null,
          textConstraint: item.textConstraint ? cleanedTextConstraint : null,
          numberConstraint: item.numberConstraint
            ? cleanedNumberConstraint
            : null,
          multipleChoiceConstraint: undefined, // remove the original object
        };
      });
    } catch (error) {
      console.log(error);
    }
    // const survey = await this.surveyRepository
    //   .createQueryBuilder("survey")
    //   .leftJoinAndSelect("survey.questions", "question")
    //   .leftJoinAndSelect("question.options", "option")
    //   .leftJoinAndSelect("question.answerLogs", "answerLog")
    //   .leftJoinAndSelect("answerLog.answerOption", "answerOption")
    //   .where({ universalId: surveyId })
    //   .getOne();
    // console.log(survey);
    // const survey = await this.surveyRepository.findOne({
    //   where: { universalId: surveyId },
    //   relations: ["questions", "questions.options"],
    // });
  }

  async findQuestionWithoutAnswerBySurveyId(
    surveyId: string
  ): Promise<any[] | null> {
    try {
      // TODO => instead of leftJoin using eager in entities for refactoring later
      const query = await this.questionRepository
        .createQueryBuilder("question")
        .leftJoinAndSelect("question.options", "option")
        .innerJoin("question.survey", "survey")
        .where("survey.universalId = :surveyId", { surveyId })
        .getMany();
      // console.log(query);
      // return query;
      return query.map((item) => {
        const { id, createdAt, ...cleanedTextConstraint } =
          item.textConstraint || {};
        const {
          id: _id,
          createdAt: _createdAt,
          ...cleanedNumberConstraint
        } = item.numberConstraint || {};

        return {
          ...item,
          options: item.options?.map((opt) => opt.textOption) || [],
          maxSelectedOptions: item.multipleChoiceConstraint
            ? item.multipleChoiceConstraint.maxSelectedOption
            : null,
          textConstraint: item.textConstraint ? cleanedTextConstraint : null,
          numberConstraint: item.numberConstraint
            ? cleanedNumberConstraint
            : null,
          multipleChoiceConstraint: undefined, // remove the original object
        };
      });
    } catch (error) {
      console.log(error);
    }
  }

  async findQuestionAnswerByUserId(
    surveyId: string,
    userId: string
  ): Promise<any[] | null> {
    try {
      const query = await this.questionRepository
        .createQueryBuilder("question")
        .leftJoinAndSelect("question.options", "option")
        .leftJoinAndSelect("question.answerLogs", "answerLog")
        .leftJoinAndSelect("question.textConstraint", "textConstraint")
        .leftJoinAndSelect("question.numberConstraint", "numberConstraint")
        .leftJoinAndSelect(
          "question.multipleChoiceConstraint",
          "multipleChoiceConstraint"
        )
        .leftJoinAndSelect("answerLog.answerOption", "answerOption")
        .innerJoin("question.survey", "survey")
        .where("survey.universalId = :surveyId", { surveyId })
        .andWhere("answerLog.answererId = :userId", { userId })
        .getMany();
      return query;
    } catch (error) {
      console.log(error);
    }
  }

  async updateSurveyByUniversalId(surveyId: string, updatedData) {
    try {
      const surveyToUpdate = await this.findSurveyByUniversalId(surveyId);
      // const surveyToUpdate = await this.surveyRepository.findOne({
      //   where: { universalId: surveyId },
      // });
      console.log("test", surveyToUpdate);
      for (const key in updatedData) {
        if (key === "universalId") continue;
        if (key === "createdAt" || key === "updatedAt") continue;
        if (updatedData[key] !== undefined) {
          surveyToUpdate.data[key] = updatedData[key];
        }
      }
      const saveSurveyUpdate = await this.surveyRepository.save(
        surveyToUpdate.data
      );
      return saveSurveyUpdate;
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to update survey");
    }
  }

  async deleteSurveyByUniversalId(surveyId: string) {
    try {
      const deleteSurvey = await this.surveyRepository.softDelete({
        universalId: surveyId,
      });
      return deleteSurvey;
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to delete survey");
    }
  }
}
