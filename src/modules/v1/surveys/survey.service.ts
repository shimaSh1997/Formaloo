// import { DeleteResult, Not, Repository, UpdateResult } from "typeorm";
// import { IPaginationAndData } from "../../../common/pagination";
// import { QueryGenerator } from "../../../common/processQueryParams";
// import { FlowEntity } from "./survey.entity";
// import { CreateFlowDto } from "./dtos/create.dto";
// import { repository } from "../../../main";

// export class FlowService {
//   private flowRepository: Repository<FlowEntity>;

//   constructor() {
//     this.flowRepository = repository.getRepository(FlowEntity);
//   }

//   async findAllFlows(
//     queryParams: Record<string, string>
//   ): Promise<IPaginationAndData<FlowEntity[]>> {
//     const typeormQuery = this.flowRepository.createQueryBuilder("flow");
//     const queryGenerator = new QueryGenerator<FlowEntity>({
//       typeormQuery,
//       queryParams,
//       entity: this.flowRepository,
//       alias: "flow",
//     });
//     const result = await queryGenerator.createFinalResult();
//     return result;
//   }

//   async findFlowByUniversalId(universalId: string): Promise<FlowEntity | null> {
//     return this.flowRepository.findOne({
//       where: { universalId: universalId },
//     });
//   }

//   async createFlow(createFlow: CreateFlowDto): Promise<FlowEntity> {
//     const flow = this.flowRepository.create(createFlow);
//     const save = await this.flowRepository.save(flow);
//     return save;
//   }

//   async deleteFlow(universalId: string): Promise<UpdateResult | 0> {
//     const flow = await this.flowRepository.findOne({
//       where: { universalId },
//     });

//     const result = await this.flowRepository.softDelete(flow.id);
//     return result;
//   }

//   // async updateComment(universalId: string, updateCommentDto: UpdateCommentDto, userId: string): Promise<FlowEntity|0>{

//   // 	const comment = await this.flowRepository.findOne({
//   // 		where:{universalId}
//   // 	})
//   // 	// creator just can update comment
//   // 	if( comment.creator.universalId !== userId) return 0;

//   // 	if (comment?.commentType === CommentTypeEnum.LINK) return null;
//   // 	comment.content = updateCommentDto.content;

//   // 	return await this.flowRepository.save(comment)
//   // }
// }
