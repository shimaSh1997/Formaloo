import mainDatabase from "../../../typeorm/mainDatabase";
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

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.answerLogRepository = dbInstance.getRepository(AnswerLogEntity);
    this.answerLogRepository = dbInstance.getRepository(AnswerLogEntity);
  }

  async createAnswerLog(
    createAnswerLog: CreateAnswerLogType
  ): Promise<AnswerLogEntity> {
    const answerLog = this.answerLogRepository.create(createAnswerLog);
    const save = await this.answerLogRepository.save(answerLog);
    return save;
  }
}
