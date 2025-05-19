import { EntityMetadata, Repository, SelectQueryBuilder } from 'typeorm';
import { IPaginationAndData, IReqPagination, paginationRes } from './pagination';
import { IResPagination } from '../modules/v1/type';

interface IPayload<T> {
	entity: Repository<T>;
	typeormQuery: SelectQueryBuilder<T>;
	queryParams: Record<string, string>;
	alias: string;
	columns?: string[];
	
}

export class QueryGenerator<T> {
	public payload: IPayload<T>;
	paginationReq: IReqPagination = { take: 0, skip: 0 };
	paginationRes: IResPagination = { page: 1, limit: 10, items: 0, pages: 0 };
	sortField: string = null;
	sortOrder: 'ASC' | 'DESC' = 'DESC';
	validFields: Record<string, string>;
	columns: string[];

	constructor(payload: IPayload<T>) {
		this.payload = payload;
		this.validFields = this.getEntityFields();
		this.paginationRes.page = +(this.payload?.queryParams?.page?.toString() || '1');
		this.paginationRes.limit = +(this.payload?.queryParams?.limit?.toString() || '10');
		this.columns = payload.columns;
		if (payload?.queryParams?.sortField && this.validFields[payload.queryParams.sortField])
			this.sortField = payload?.queryParams.sortField;
		if (payload?.queryParams?.sortOrder)
			this.sortOrder = payload?.queryParams.sortOrder.toUpperCase() as 'ASC' | 'DESC';
		this.applyPagination();
		this.generateQueryObject();
	}
	async createFinalResult(): Promise<IPaginationAndData<T[]>> {
		const [data, total] = await this.payload.typeormQuery.getManyAndCount();
		return paginationRes<T[]>(data, this.paginationReq, total);
	}
	


	getEntityFields(): { [key: string]: string } {
		const entityMetadata: EntityMetadata = this.payload.entity.metadata;
		const fields: { [key: string]: string } = {};

		entityMetadata.columns.forEach((column) => {
			fields[column.propertyName] =
				column.type instanceof Function ? column.type.name.toLowerCase() : column.type;
		});

		return fields;
	}

	isValidObject(obj: any): boolean {
		const forbiddenKeys = ['__proto__', 'constructor', 'prototype'];

		if (typeof obj !== 'object' || obj === null) return false;

		for (const key in obj) {
			if (forbiddenKeys.includes(key)) {
				return false;
			}
			if (typeof obj[key] === 'object' && obj[key] !== null) {
				if (!this.isValidObject(obj[key])) return false;
			}
		}

		return true;
	}

	applyPagination() {
		if (!Number.isInteger(this.paginationRes.page) || this.paginationRes.page < 1)
			this.paginationRes.page = 1;
		if (!Number.isInteger(this.paginationRes.limit) || this.paginationRes.limit < 10)
			this.paginationRes.limit = 10;
		else if (this.paginationRes.limit > 100) this.paginationRes.limit = 100;
		this.paginationReq.take = this.paginationRes.limit;
		this.paginationReq.skip = (this.paginationRes.page - 1) * this.paginationRes.limit;
		this.payload.typeormQuery.skip(this.paginationReq.skip).take(this.paginationReq.take);
	}

	applySort() {
		if (this.validFields[this.sortField]) {
			this.payload.typeormQuery.orderBy(this.sortField, this.sortOrder);
		}
	}
	applySelectedColmn() {
		if (this.columns) {
			this.payload.typeormQuery.select(this.columns);
		}
	}
	applyWhere() {
		// if (this.customerFilter) {
		// 	this.payload.typeormQuery.where({ customer: { id: this.customerFilter } });
		// }
		
	}
	
	

	generateQueryObject = () => {
		this.applySelectedColmn();
	};
}
