import mainDatabase from "../../../typeorm/mainDatabase";
import { SurveyEntity } from "./survey.entity";
import { CreateSurveyType } from "./dtos/create.dto";
import { IPaginationAndData } from "../../../common/pagination";
import { QueryGenerator } from "../../../common/processQueryParams";

export class SurveyService {
  private surveyRepository: any;

  constructor() {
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
}
