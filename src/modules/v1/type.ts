export interface IPaginationReq {
  skip: number; // تعداد رکوردهایی که باید نادیده گرفته شود
  take: number; // تعداد رکوردهایی که باید بازگردانده شود
}
export interface IResPagination {
  page: number;
  limit: number;
  items: number;
  pages: number;
}
