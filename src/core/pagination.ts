import { IResPagination } from "../modules/v1/type";
export interface IReqPagination {
  take: number;
  skip: number;
}
export interface IPaginationAndData<T> {
  data: T;
  pagination: IResPagination;
}

const minLimit = 10;
const maxLimit = 100;

export const paginationReq = (
  query: Record<string, string>
): IReqPagination => {
  if (!!query.page) {
    let page = 1;
    let limit = 10;

    if (query.page.toString().match(/^\d+$/)) page = +query.page || 1;
    if (!!query.limit) {
      if (query.limit.toString().match(/^\d+$/)) limit = +query.limit;
    }

    if (page < 1) page = 1;
    if (limit < minLimit) limit = minLimit;
    else if (maxLimit < limit) limit = maxLimit;
    return {
      skip: (page - 1) * limit,
      take: limit,
    };
  } else if (!!query.limit) {
    const page = 1;
    let limit = 10;
    if (query.limit.toString().match(/^\d+$/)) limit = +query.limit;
    return {
      skip: (page - 1) * limit,
      take: limit,
    };
  } else {
    return {
      skip: 0,
      take: 10,
    };
  }
};

export const paginationRes = <T>(
  data: T,
  { take, skip }: IReqPagination,
  total: number
): IPaginationAndData<T> => {
  return {
    data: data,
    pagination: {
      page: Math.round((take + skip) / take),
      limit: take,
      items: total,
      pages: Math.ceil(total / take),
    },
  };
};
