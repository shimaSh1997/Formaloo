import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../common/pagination";
import { QueryGenerator } from "../../../common/processQueryParams";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionType } from "./dtos/create.dto";
import { TextConstraintEntity } from "../textConstraint/textConstraint.entity";
import { NumberConstraintEntity } from "../numberConstraint/numberConstraint.entity";
import { typeOfAnswer } from "./type";
import { MultipleChoiceConstraintEntity } from "../multipleChoiceConstraint/multipleChoiceConstraint.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { dataSource } from "../../../typeorm/data-source";
import { SurveyEntity } from "../surveys/survey.entity";

export class HttpException extends Error {
  constructor(
    public status: number,
    public message: string
  ) {
    super(message);
  }
}
export class QuestionService {
  private questionRepository: any;
  private textConstraintRepository: any;
  private numberConstraintRepository: any;
  private multipleChoiceConstraintRepository: any;
  private questionOptionRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
    this.questionOptionRepository =
      dbInstance.getRepository(QuestionOptionEntity);
    this.textConstraintRepository =
      dbInstance.getRepository(TextConstraintEntity);
    this.numberConstraintRepository = dbInstance.getRepository(
      NumberConstraintEntity
    );
    this.multipleChoiceConstraintRepository = dbInstance.getRepository(
      MultipleChoiceConstraintEntity
    );
  }

  // TODO => this implementation need transaction RollBack
  async createQuestion(
    createQuestion: CreateQuestionType
  ): Promise<QuestionEntity> {
    return await dataSource.transaction(async (manager) => {
      const questionRepo = manager.getRepository(QuestionEntity);
      const textConstraintRepo = manager.getRepository(TextConstraintEntity);
      const numberConstraintRepo = manager.getRepository(
        NumberConstraintEntity
      );
      const mcConstraintRepo = manager.getRepository(
        MultipleChoiceConstraintEntity
      );
      const optionRepo = manager.getRepository(QuestionOptionEntity);
      const survey = await manager
        .getRepository(SurveyEntity)
        .findOneBy({ universalId: createQuestion.surveyId });

      const { options, ...questionData } = createQuestion;
      console.log("questionData::: ", questionData);
      console.log("options: ", options);

      const question = questionRepo.create({...questionData,survey});
      const savedQuestion = await manager.save(question);

      // throw new Error("Simulate failure")

      if (
        createQuestion.answerType === typeOfAnswer.TEXT &&
        createQuestion.textConstraint
      ) {
        const textConstraint = textConstraintRepo.create({
          ...createQuestion.textConstraint,
          question: savedQuestion,
        });
        await manager.save(textConstraint);
      }

      if (
        createQuestion.answerType === typeOfAnswer.NUMBER &&
        createQuestion.numberConstraint
      ) {
        const numberConstraint = numberConstraintRepo.create({
          ...createQuestion.numberConstraint,
          question: savedQuestion,
        });
        await manager.save(numberConstraint);
      }

      if (
        createQuestion.answerType === typeOfAnswer.MULTIPLE_CHOICE &&
        createQuestion.multipleChoiceConstraint
      ) {
        const multipleChoiceConstraint = mcConstraintRepo.create({
          ...createQuestion.multipleChoiceConstraint,
          question: savedQuestion,
        });
        await manager.save(multipleChoiceConstraint);
      }
      if (
        createQuestion.options &&
        createQuestion.answerType === typeOfAnswer.MULTIPLE_CHOICE
      ) {
        const options = createQuestion.options?.map((opt) => ({
          textOption: opt,
          question: savedQuestion,
        }));

        await manager.save(optionRepo.create(options));
      }
      return savedQuestion;
    });
  }

  async findAllQuestions(
    page: number = 1,
    limit: number = 10
  ): Promise<{ data: QuestionEntity[]; total: number }> {
    try {
      const [data, total] = await this.questionRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
      });
      return { data, total };
    } catch (error) {
      console.error(error);
      throw new HttpException(400, "Failed to fetch questions");
    }
  }

  async findQuestionByUniversalId(
    universalId: string
  ): Promise<QuestionEntity | null> {
    return this.questionRepository.findOne({
      where: { universalId: universalId },
    });
  }
}
