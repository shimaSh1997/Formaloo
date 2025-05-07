import { Response } from "express";
import { IResPagination } from "../modules/v1/type";

interface INotFoundPayload {
  res: Response;
  name?: string;
  data?: any;
  pagination?: IResPagination;
  status?: number;
}

interface IInternalServerErrorPayload {
  res: Response;
  status?: number;
  message?: string;
}

interface IFoundedPayload {
  res: Response;
  data: any;
  pagination?: IResPagination;
  name?: string;
  status?: number;
}

interface ICreatedPayload {
  res: Response;
  data?: any;
  name?: string;
  status?: number;
}

type IUpdatedPayload = ICreatedPayload;

interface IDeletedPayload {
  res: Response;
  data?: any;
  name?: string;
  status?: number;
}

// interface IResponse {
// 	data: any;
// 	internalServerError: boolean;
// 	notFound: boolean;
// 	success: boolean;
// 	message: string;
// 	status?: number;
// }
type IErrors = Record<
  string,
  | string
  | Record<
      string,
      string | Record<string, Record<string, string | Record<string, string>>>
    >
>;
export class HttpResponse {
  private name: string;
  constructor(payload: { name: string }) {
    this.name = payload.name;
  }
  public notFound(payload: INotFoundPayload) {
    const { res, name = this.name, data = [] } = payload;
    if (!res.headersSent) {
      const response = {
        data: data,
        internalServerError: false,
        notFound: true,
        success: false,
        message: `${name} not found`,
        status: payload.status || 200,
      };
      if (payload.pagination) response["pagination"] = payload.pagination;
      res.status(200).json(response);
    }
  }

  public internalServerError(payload: IInternalServerErrorPayload) {
    const { res } = payload;
	// console.log(payload)
    if (!res.headersSent)
      res.status(400).json({
        internalServerError: true,
        notFound: false,
        success: false,
        message: payload.message || "Internal Server Error",
        status: payload.status || 400,
      });
  }

  public founded(payload: IFoundedPayload) {
    const { res, name = this.name, data } = payload;
    if (!res.headersSent) {
      const response = {
        data,
        internalServerError: false,
        notFound: false,
        success: true,
        message: `${name} retrieved successfully`,
        status: payload.status || 200,
      };
      if (payload.pagination) response["pagination"] = payload.pagination;
      res.status(200).json(response);
    }
  }

  public created(payload: ICreatedPayload) {
    const { res, name = this.name, data } = payload;
    if (!res.headersSent)
      res.status(201).json({
        data,
        internalServerError: false,
        notFound: false,
        success: true,
        message: `${name} created successfully`,
        status: payload.status || 201,
      });
  }

  public updated(payload: IUpdatedPayload) {
    const { res, name = this.name, data } = payload;
    if (!res.headersSent)
      res.status(200).json({
        data,
        internalServerError: false,
        notFound: false,
        success: true,
        message: `${name} updated successfully`,
        status: payload.status || 200,
      });
  }

  public deleted(payload: IDeletedPayload) {
    const { res, name = this.name, data } = payload;
    if (!res.headersSent)
      res.status(200).json({
        data,
        internalServerError: false,
        notFound: false,
        success: true,
        message: `${name} deleted successfully`,
        status: payload.status || 200,
      });
  }

  public unAuthorized(res: Response, status?: number) {
    if (!res.headersSent) {
      res.status(401).json({
        data: null,
        internalServerError: false,
        notFound: false,
        success: false,
        message: "Unauthorized access. Please login to access this resource.",
        status: status || 401,
      });
    }
  }
  public unAccess(res: Response, status?: number) {
    if (!res.headersSent) {
      return res.status(403).json({
        data: null,
        internalServerError: false,
        notFound: false,
        success: false,
        message: "You are not registered as a user of this system",
        status: status || 403,
      });
    }
  }
  public badRequest(
    res: Response,
    errorType:
      | "queryValidation"
      | "bodyValidation"
      | "paramsValidation"
      | "headerValidation",
    errors: IErrors,
    status?: number
  ) {
    if (!res.headersSent) {
      let message: string =
        "The request could not be processed due to invalid data. Please check your input and try again";
      if (errorType === "queryValidation")
        message =
          "Validation error: The query parameters provided are invalid. Please review and correct the query parameters.";
      else if (errorType === "bodyValidation")
        message =
          "Validation error: Please review the provided data and ensure all required fields are correctly filled out.";
      else if (errorType === "paramsValidation")
        message =
          "Validation error: One or more parameters in your request are incorrect. Please check the parameters and try again.";
      else if (errorType === "headerValidation")
        message =
          "Validation error: The request headers are invalid. Please ensure the headers meet the required specifications.";
      res.status(400).json({
        data: null,
        errors,
        internalServerError: false,
        notFound: false,
        success: false,
        message,
        status: status || 400,
      });
    }
  }
}
