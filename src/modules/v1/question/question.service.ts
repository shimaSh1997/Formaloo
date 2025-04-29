import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../common/pagination";
import { QueryGenerator } from "../../../common/processQueryParams";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionType } from "./dtos/create.dto";

export class QuestionService {
  private questionRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
  }

  async createQuestion(createQuestion: CreateQuestionType): Promise<QuestionEntity> {
    const question = this.questionRepository.create(createQuestion);
    const save = await this.questionRepository.save(question);
    return save;
  }

  async findAllQuestions(
    queryParams: Record<string, string>
  ): Promise<IPaginationAndData<QuestionEntity[]>> {
    const typeormQuery = this.questionRepository.createQueryBuilder("question");

    const queryGenerator = new QueryGenerator<QuestionEntity>({
      typeormQuery,
      queryParams,
      entity: this.questionRepository,
      alias: "question",
    });
    const result = await queryGenerator.createFinalResult();
    return result;
  }

  async findQuestionByUniversalId(
    universalId: string
  ): Promise<QuestionEntity | null> {
    return this.questionRepository.findOne({
      where: { universalId: universalId },
    });
  }
}
