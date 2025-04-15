// import { Request, Response } from 'express';
// import { Controller, Delete, Get, Post, Put } from '../../../common/decorators';
// import { ValidateBody, ValidateParams, ValidateQuery } from '../../../common/validators';
// import { HttpResponse } from '../../../common/HttpResponse';
// import { paginationParamsValidation } from '../../../common/validators/paginationParams.validator';
// import { FlowService } from './survey.service';
// import { createFlowSchema } from './validators/create.validator';
// import { universalIdInParamsValidate } from '../../../common/validators/getByUniversalId.validator';



// @Controller('/flow')
// export class FlowController {
// 	private flowService: FlowService;
// 	private httpResponse: HttpResponse;

// 	constructor() {
// 		this.flowService = new FlowService();
// 		this.httpResponse = new HttpResponse({
// 			name: 'Flow',
// 		});
// 	}

// 	@Get()
// 	@ValidateQuery(paginationParamsValidation)
// 	async getFlows(req: Request, res: Response): Promise<void> {
// 		try {
// 			const result = await this.flowService.findAllFlows(
// 				req.query as Record<string, string>,
// 			);
// 			if (result.data.length) {
// 				this.httpResponse.founded({
// 					res,
// 					...result,
// 				});
// 			} else {
// 				this.httpResponse.notFound({
// 					res,
// 					data: [],
// 				});
// 			}
// 		} catch (error) {
// 			console.log(error);
// 			this.httpResponse.internalServerError({
// 				res,
// 			});
// 		}
// 	}


// 	@Get('/:universalId')
// 	@ValidateParams(universalIdInParamsValidate)
// 	async getFlow(req: Request, res: Response): Promise<void> {
// 		try {
// 			const flow = await this.flowService.findFlowByUniversalId(req.params.universalId);
// 			if (flow) {
// 				this.httpResponse.founded({
// 					res,
// 					data: flow,
// 				});
// 			} else {
// 				this.httpResponse.notFound({
// 					res,
// 					data: null,
// 				});
// 			}
// 		} catch (error) {
// 			console.log(error);
// 			this.httpResponse.internalServerError({
// 				res,
// 			});
// 		}
// 	}
// 	// set header
// 	@Post()
// 	@ValidateBody(createFlowSchema)
// 	async createFlow(req: Request, res: Response): Promise<void> {
// 		try {
// 			req.body.creatorId = req.headers?.['x-user-id'].toString();
// 			const newFlow = await this.flowService.createFlow(req.body);
// 			this.httpResponse.created({
// 				res,
// 				data: newFlow,
// 			});
// 		} catch (error) {
// 			console.log(error);
// 			this.httpResponse.internalServerError({
// 				res,
// 			});
// 		}
// 	}
// 	// set header
// 	// @Put('/:universalId')
// 	// @ValidateParams(universalIdInParamsValidate)
// 	// @ValidateBody(updateCommentSchema)
// 	// async updateComment(req: Request, res: Response): Promise<void> {
// 	// 	try {
// 	// 		const updatedTask = await this.flowService.updateComment(
// 	// 			req.params.universalId,
// 	// 			req.body as UpdateCommentDto,
// 	// 			req.headers?.["X-User-ID"].toString()
// 	// 		);
// 	// 		if (updatedTask) {
// 	// 			return this.httpResponse.updated({
// 	// 				res,
// 	// 				data: updatedTask,
// 	// 			});
// 	// 		}else if( updatedTask == 0){
// 	// 			res.status(400).json({ message: 'این کاربر امکان ویرایش این نظر را ندارد.' });
// 	// 		}else if (updatedTask === undefined){
// 	// 			res.status(400).json({ message: 'نظر دیده شده است.' });
// 	// 		} else {
// 	// 			return this.httpResponse.notFound({
// 	// 				res,
// 	// 				data: null,
// 	// 			});
// 	// 		}
// 	// 	} catch (error) {
// 	// 		console.log(error);
// 	// 		return this.httpResponse.internalServerError({
// 	// 			res,
// 	// 		});
// 	// 	}
// 	// }

// 	@Delete('/:universalId')
// 	@ValidateParams(universalIdInParamsValidate)
// 	async deleteFlow(req: Request, res: Response): Promise<void> {
// 		try {
// 			const result = await this.flowService.deleteFlow(req.params.universalId);
			
// 			if (result) {
// 				this.httpResponse.deleted({
// 					res,
// 					data: null,
// 				});
// 			}else {
// 				this.httpResponse.notFound({
// 					res,
// 					data: null,
// 				});
// 			}

// 		} catch (error) {
// 			console.log(error);
// 			this.httpResponse.internalServerError({
// 				res,
// 			}
// 		);
// 		}
// 	}
// }
