import mainDatabase from "../../../typeorm/mainDatabase";
import { ResponseEntity } from "./response.entity";

export class ResponseService {
  private responseRepository: any;

  constructor() {
    this.initializeRepository();
  }

  public async initializeRepository(): Promise<void> {
    const dbInstance = await mainDatabase.getInstance();
    this.responseRepository = dbInstance.getRepository(ResponseEntity);
  }

  //   async createResponse(createResponse: CreateResponseType): Promise<ResponseEntity> {
  //     const survey = this.responseRepository.create(createResponse);
  //     const save = await this.responseRepository.save(survey);
  //     return save;
  //   }

  //   async findAllResponses(
  //     queryParams: Record<string, string>
  //   ): Promise<IPaginationAndData<ResponseEntity[]>> {
  //     const typeormQuery = this.responseRepository.createQueryBuilder("response");

  //     const queryGenerator = new QueryGenerator<ResponseEntity>({
  //       typeormQuery,
  //       queryParams,
  //       entity: this.responseRepository,
  //       alias: "response",
  //     });
  //     const result = await queryGenerator.createFinalResult();
  //     return result;
  //   }

  //   async findResponseByUniversalId(
  //     universalId: string
  //   ): Promise<ResponseEntity | null> {
  //     return this.responseRepository.findOne({
  //       where: { universalId: universalId },
  //     });
  //   }
}
