import mainDatabase from "../../../typeorm/mainDatabase";
import { IPaginationAndData } from "../../../core/pagination";
import { QueryGenerator } from "../../../core/processQueryParams";
import { QuestionEntity } from "./question.entity";
import { CreateQuestionType } from "./dtos/create.dto";
import { TextConstraintEntity } from "../textConstraint/textConstraint.entity";
import { NumberConstraintEntity } from "../numberConstraint/numberConstraint.entity";
import { typeOfAnswer } from "./type";
import { MultipleChoiceConstraintEntity } from "../multipleChoiceConstraint/multipleChoiceConstraint.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { dataSource } from "../../../typeorm/data-source";
import { SurveyEntity } from "../surveys/survey.entity";
import { IoException } from "../../../core/exceptionHandling";
import {
  GItemRespModel,
  GItemsRespModel,
} from "../../../core/global-DTO/response.dto";
import { AnswerLogEntity } from "../answerLog/answerLog.entity";
import { Repository } from "typeorm";

export class QuestionService {
  private questionRepository: Repository<QuestionEntity>;
  private textConstraintRepository: any;
  private numberConstraintRepository: any;
  private multipleChoiceConstraintRepository: any;
  private questionOptionRepository: any;
  private answerLogRepository: Repository<AnswerLogEntity>;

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
    this.answerLogRepository = dbInstance.getRepository(AnswerLogEntity);
  }

  async createQuestion(
    createQuestion: CreateQuestionType
  ): Promise<QuestionEntity> {
    return await dataSource.transaction(async (manager) => {
      const questionRepo = manager.getRepository(QuestionEntity);
      const maxOrder = await questionRepo
        .createQueryBuilder("question")
        .select("MAX(question.order)", "maxOrder")
        .getRawOne();
      const nextOrder = (maxOrder.maxOrder || 0) + 1;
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

      const question = questionRepo.create({
        ...questionData,
        survey,
        order: nextOrder,
      });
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
        (createQuestion.answerType === typeOfAnswer.MULTIPLE_CHOICE &&
          createQuestion.maxSelectedOptions) ||
        (typeOfAnswer.SINGLE_CHOICE && createQuestion.maxSelectedOptions)
      ) {
        const multipleChoiceConstraint = mcConstraintRepo.create({
          question: savedQuestion,
        });
        await manager.save(multipleChoiceConstraint);
      }
      if (
        createQuestion.options &&
        (createQuestion.answerType === typeOfAnswer.MULTIPLE_CHOICE ||
          createQuestion.answerType === typeOfAnswer.SINGLE_CHOICE)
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
  ): Promise<GItemsRespModel<QuestionEntity>> {
    //for test catch error
    try {
      // throw new Error("Mocked DB error");

      const [data, total] = await this.questionRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
      });
      const pages = Math.ceil(total / limit);

      return {
        data,
        success: true,
        message: "Questions retrieved successfully",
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
        message: "Failed to fetch questions",
        err: error instanceof Error ? error.message : "Database error",
        code: "QUESTIONS_FETCH_ERROR",
      };
    }
  }

  async findQuestionByUniversalId(
    universalId: string
  ): Promise<GItemRespModel<QuestionEntity | null>> {
    try {
      const question = await this.questionRepository.findOne({
        where: { universalId: universalId },
      });
      return {
        data: question,
        success: true,
        message: "Question retrieved successfully",
      };
    } catch (error) {
      // console.error("Error fetching questions:", error);
      return {
        data: [],
        success: false,
        // message: "Failed to fetch question",
        err: error instanceof Error ? error.message : "Database error",
        code: "QUESTION_FETCH_ERROR",
      };
    }
  }

  async updateQuestionByUniversalId(
    questionId: string,
    updatedData
  ): Promise<GItemRespModel<QuestionEntity | null>> {
    try {
      const questionQuery = await this.questionRepository
        .createQueryBuilder("question")
        .leftJoinAndSelect("question.answerLogs", "answerLog")
        .where({ universalId: questionId })
        .getOne();
      if (questionQuery.answerLogs.length !== 0) {
        return {
          data: null,
          success: true,
          message: "could not update bacause question have answerLogs",
        };
      }
      const questionToUpdate = await this.findQuestionByUniversalId(questionId);

      for (const key in updatedData) {
        if (key === "universalId") continue;
        if (key === "createdAt" || key === "updatedAt" || key === "answerType")
          continue;
        if (updatedData[key] !== undefined) {
          questionToUpdate.data[key] = updatedData[key];
        }
      }
      const saveQuestionUpdate = await this.questionRepository.save(
        questionToUpdate.data
      );
      return {
        data: saveQuestionUpdate,
        success: true,
        message: "Question updated successfully",
      };
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to update question");
    }
  }

  async deleteQuestionByUniversalId(
    questionId: string
  ): Promise<GItemRespModel<QuestionEntity | null>> {
    try {
      const question = await this.questionRepository.findOne({
        where: { universalId: questionId },
        relations: ["options"],
      });
      if (!question) {
        return null;
      }
      if (
        question.answerType === typeOfAnswer.SINGLE_CHOICE ||
        question.answerType === typeOfAnswer.MULTIPLE_CHOICE
      ) {
        if (question.options) {
          console.log("question.options:::", question.options);
          const deleteQuestion = await this.questionRepository.softDelete({
            universalId: questionId,
          });
          const option = await this.questionOptionRepository.softDelete({
            question: {
              id: question.id,
            },
          });
          return {
            data: deleteQuestion,
            success: true,
            message: "Question deleted successfully",
          };
        }
      }
       else {
          const deleteQuestion = await this.questionRepository.softDelete({
            universalId: questionId,
          });
          return {
            data: deleteQuestion,
            success: true,
            message: "Question deleted successfully",
          };
        }
    } catch (error) {
      console.log(error);
      throw new IoException("Failed to delete question");
    }
  }
}
