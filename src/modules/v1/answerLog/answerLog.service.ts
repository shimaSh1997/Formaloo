import { IoException } from "../../../core/exceptionHandling";
import mainDatabase from "../../../typeorm/mainDatabase";
import { QuestionEntity } from "../question/question.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerLogEntity } from "./answerLog.entity";
import { AnswerLogInput, createAnswerLogListType } from "./dtos/create.dto";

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
    createAnswerLogs: AnswerLogInput[]
  ): Promise<AnswerLogEntity[]> {
    try {
      const createdLogs: AnswerLogEntity[] = [];

      for (const createAnswerLog of createAnswerLogs) {
        const {
          surveyId,
          cellphoneNumber,
          questionId,
          answerOptionId,
          answererId,
          ...data
        } = createAnswerLog;
        const survey = await this.surveyRepository.findOneBy({
          universalId: surveyId,
        });

        const question = await this.questionRepository.findOneBy({
          universalId: questionId,
        });
        let entityAnswerLog;
        if (
          question.answerType === "TEXT" ||
          question.answerType === "NUMBER" ||
          question.answerType === "DATE"
        ) {
          entityAnswerLog = this.answerLogRepository.create({
            ...data,
            survey,
            question
          });
          // const save = await this.answerLogRepository.save(
          //   answerLogForTextSample
          // );
          // return save;
        } else {
          const answerOption = await this.questionOption.findOneBy({
            id: answerOptionId,
          });
          entityAnswerLog = await this.answerLogRepository.create({
            ...data,
            survey,
            question,
            answerOption
          });
          // const save = await this.answerLogRepository.save(
          //   answerLogForOptionalSample
          // );
          // return save;
        }
        createdLogs.push(entityAnswerLog);
      }
      const savedLogs = await this.answerLogRepository.save(createdLogs);
      return savedLogs;
    } catch (error) {
      console.error(error);
      throw new IoException("Failed to create AnswerLog");
    }
  }
}
