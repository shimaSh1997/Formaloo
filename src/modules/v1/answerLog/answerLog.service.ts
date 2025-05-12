import mainDatabase from "../../../typeorm/mainDatabase";
import { QuestionEntity } from "../question/question.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerLogEntity } from "./answerLog.entity";
import { CreateAnswerLogType } from "./dtos/create.dto";

export class HttpException extends Error {
  constructor(
    public status: number,
    public message: string
  ) {
    super(message);
  }
}
export class AnswerLogService {
  private answerLogRepository: any;
  private surveyRepository: any;
  private questionRepository: any;
  private questionOption: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.answerLogRepository = dbInstance.getRepository(AnswerLogEntity);
    this.surveyRepository = dbInstance.getRepository(SurveyEntity);
    this.questionRepository = dbInstance.getRepository(QuestionEntity);
    this.questionOption = dbInstance.getRepository(QuestionOptionEntity);
  }

  async createAnswerLog(
    createAnswerLog: CreateAnswerLogType
  ): Promise<AnswerLogEntity> {
    try {
      const { surveyId, questionId, answerOptionId, ...data } = createAnswerLog;
      const survey = await this.surveyRepository.findOneBy({
        universalId: surveyId,
      });

      const question = await this.questionRepository.findOneBy({
        universalId: questionId,
      });

      if (
        question.answerType === "TEXT" ||
        question.answerType === "NUMBER" ||
        question.answerType === "DATE"
      ) {
        const answerLogForTextSample = this.answerLogRepository.create({
          ...createAnswerLog,
          survey,
          question,
        });
        const save = await this.answerLogRepository.save(
          answerLogForTextSample
        );
        return save;
      } else {
        const answerOption = await this.questionOption.findOneBy({
          id: answerOptionId,
        });
        const answerLogForOptionalSample =
          await this.answerLogRepository.create({
            ...createAnswerLog,
            survey,
            question,
            answerOption,
          });
        const save = await this.answerLogRepository.save(
          answerLogForOptionalSample
        );
        return save;
      }
    } catch (error) {
      console.error(error);
      throw new HttpException(400, "Failed to create AnswerLog");
    }
  }
}
