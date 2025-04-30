import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../common/pagination";
import { QueryGenerator } from "../../../common/processQueryParams";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionType } from "./dtos/create.dto";
import { TextConstraintEntity } from "../textConstraint/textConstraint.entity";
import { NumberConstraintEntity } from "../numberConstraint/numberConstraint.entity";
import { typeOfAnswer } from "./type";
import { create } from "domain";

export class QuestionService {
  private questionRepository: any;
  private textConstraintRepository: any;
  private numberConstraintRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
    this.textConstraintRepository =
      dbInstance.getRepository(TextConstraintEntity);
    this.numberConstraintRepository = dbInstance.getRepository(
      NumberConstraintEntity
    );
  }

  // TODO => this implementation need transaction RollBack
  async createQuestion(
    createQuestion: CreateQuestionType
  ): Promise<QuestionEntity> {
    const question = this.questionRepository.create(
      createQuestion,
    );

    const savedQuestion = await this.questionRepository.save(question);

    if (
      createQuestion.answerType === typeOfAnswer.TEXT &&
      createQuestion.textConstraint
    ) {
      const textConstraint = this.textConstraintRepository.create({
        ...createQuestion.textConstraint,
        question: savedQuestion,
      });

      await this.textConstraintRepository.save(textConstraint);
    }

    if (
      createQuestion.answerType === typeOfAnswer.NUMBER &&
      createQuestion.numberConstraint
    ) {
      const numberConstraint = this.numberConstraintRepository.create({
        ...createQuestion.numberConstraint,
        question: savedQuestion,
      });
      await this.numberConstraintRepository.save(numberConstraint);
    }

    return savedQuestion;
  }

  async findAllQuestions(
    queryParams: Record<string, string>
  ): Promise<IPaginationAndData<QuestionEntity[]>> {
    console.log("queryParams: ", queryParams);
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
