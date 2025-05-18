import mainDatabase from "../../../typeorm/mainDatabase";
import { SurveyEntity } from "./survey.entity";
import { CreateSurveyType } from "./dtos/create.dto";
import { IPaginationAndData } from "../../../common/pagination";
import { QueryGenerator } from "../../../common/processQueryParams";
import { Repository } from "typeorm";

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
    const survey = this.surveyRepository.create(createSurvey);
    const save = await this.surveyRepository.save(survey);
    return save;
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
      .leftJoinAndSelect("answerLog.answerOption","answerOption")
      .where({ universalId: surveyId })
      .getOne();
    console.log(survey);
    // const survey = await this.surveyRepository.findOne({
    //   where: { universalId: surveyId },
    //   relations: ["questions", "questions.options"],
    // });
    return survey;
  }
}
