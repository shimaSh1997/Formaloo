import mainDatabase from "../../../typeorm/mainDatabase";
import { SurveyEntity } from "./survey.entity";
import { CreateSurveyType } from "./dtos/create.dto";
import { IPaginationAndData } from "../../../core/pagination";
import { QueryGenerator } from "../../../core/processQueryParams";
import { Repository } from "typeorm";
import { IoException } from "../../../core/exceptionHandling";

export class SurveyService {
  private surveyRepository: Repository<SurveyEntity>;

  constructor() {
    this.surveyRepository = null as unknown as Repository<SurveyEntity>;

    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.surveyRepository = dbInstance.getRepository(SurveyEntity);
  }

  async createSurvey(createSurvey: CreateSurveyType): Promise<SurveyEntity> {
    try {
      const survey = this.surveyRepository.create(createSurvey);
      const save = await this.surveyRepository.save(survey);
      return save;
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to update survey");
    }
  }

  async findAllSurveys(
    queryParams: Record<string, string>
  ): Promise<IPaginationAndData<SurveyEntity[]>> {
    const typeormQuery = this.surveyRepository.createQueryBuilder("survey");

    const queryGenerator = new QueryGenerator<SurveyEntity>({
      typeormQuery,
      queryParams,
      entity: this.surveyRepository,
      alias: "survey",
    });
    const result = await queryGenerator.createFinalResult();
    return result;
  }

  async findSurveyByUniversalId(
    universalId: string
  ): Promise<SurveyEntity | null> {
    return this.surveyRepository.findOne({
      where: { universalId: universalId },
    });
  }

  async findQuestionOptionsBySurveyId(
    surveyId: string
  ): Promise<SurveyEntity | null> {
    const survey = await this.surveyRepository
      .createQueryBuilder("survey")
      .leftJoinAndSelect("survey.questions", "question")
      .leftJoinAndSelect("question.options", "option")
      .leftJoinAndSelect("question.answerLogs", "answerLog")
      .leftJoinAndSelect("answerLog.answerOption", "answerOption")
      .where({ universalId: surveyId })
      .getOne();
    console.log(survey);
    // const survey = await this.surveyRepository.findOne({
    //   where: { universalId: surveyId },
    //   relations: ["questions", "questions.options"],
    // });
    return survey;
  }

  async updateSurveyByUniversalId(surveyId: string, updatedData) {
    try {
      const surveyToUpdate = await this.findSurveyByUniversalId(surveyId);
      for (const key in updatedData) {
        if (key === "universalId") continue;
        if (key === "createdAt" || key === "updatedAt") continue;
        if (updatedData[key] !== undefined) {
          surveyToUpdate[key] = updatedData[key];
        }
      }
      const saveSurveyUpdate = await this.surveyRepository.save(surveyToUpdate);
      return saveSurveyUpdate;
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to update survey");
    }
  }
}
