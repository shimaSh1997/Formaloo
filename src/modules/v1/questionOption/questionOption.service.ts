import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../common/pagination";
import { QuestionOptionEntity } from "./questionOption.entity";
import { CreateQuestionOptionType } from "./dtos/create.dto";

export class QuestionOptionService {
  private questionOptionRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.questionOptionRepository =
      dbInstance.getRepository(QuestionOptionEntity);
  }

  async createQuestionOption(
    createQuestionOption: CreateQuestionOptionType
  ): Promise<QuestionOptionEntity> {
    const questionOption = this.questionOptionRepository.create(createQuestionOption);
    const save = await this.questionOptionRepository.save(questionOption);
    return save;
  }
}
