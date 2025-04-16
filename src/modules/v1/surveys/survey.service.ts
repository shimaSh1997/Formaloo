import mainDatabase from "../../../typeorm/mainDatabase";
import { HttpResponse } from "../../../common/HttpResponse";
import { SurveyEntity } from "./survey.entity";
import { CreateSurveyDto } from "./dtos/create.dto";

export class SurveyService {
  private surveyRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.surveyRepository = dbInstance.getRepository(SurveyEntity);
  }

  async createSurvey(createSurvey: CreateSurveyDto): Promise<SurveyEntity> {
    const survey = this.surveyRepository.create(createSurvey);
    const save = await this.surveyRepository.save(survey);
    return save;
  }
}
