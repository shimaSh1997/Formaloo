import { Response } from "express";
import {
  GErrorRespModel,
  GInsertMultipleRespModel,
  GInsertRespModel,
  GItemRespModel,
  GItemsRespModel,
} from "./global-DTO/response.dto";

export class HttpResponse {
  private defaultName: string;

  constructor(config: { name: string }) {
    this.defaultName = config.name;
  }

  // Unified response sender
  private sendResponse<T>(res: Response, response: T & { status?: number }) {
    if (!res.headersSent) {
      const status = response.status || 200;
      res.status(status).json({
        ...response,
        status,
      });
    }
  }

  // For GET multiple items
  public founded<T>(payload: {
    res: Response;
    data: T[];
    pagination?: any;
    total?: number;
    name?: string;
    message?: string;
    status?: number;
  }): void {
    const response: GItemsRespModel<T> = {
      data: payload.data,
      total: payload.total,
      pagination: payload.pagination,
      success: true,
      message:
        payload.message ||
        `${payload.name || this.defaultName} retrieved successfully`,
      status: payload.status || 200,
    };
    this.sendResponse(payload.res, response);
  }

  // For GET single item
  public item<T>(payload: {
    res: Response;
    data: T;
    name?: string;
    message?: string;
    status?: number;
  }): void {
    const response: GItemRespModel<T> = {
      data: payload.data,
      success: true,
      message:
        payload.message ||
        `${payload.name || this.defaultName} retrieved successfully`,
      status: payload.status || 200,
    };
    this.sendResponse(payload.res, response);
  }

  // For POST (single create)
  public created<T>(payload: {
    res: Response;
    data: T;
    name?: string;
    message?: string;
    status?: number;
  }): void {
    const response: GInsertRespModel<T> = {
      data: payload.data,
      created: true,
      success: true,
      message:
        payload.message ||
        `${payload.name || this.defaultName} created successfully`,
      status: payload.status || 201,
    };
    this.sendResponse(payload.res, response);
  }

  // For POST (multiple create)
  public createdMultiple<T>(payload: {
    res: Response;
    data: T[];
    name?: string;
    message?: string;
    status?: number;
  }): void {
    const response: GInsertMultipleRespModel<T> = {
      data: payload.data,
      created: true,
      success: true,
      message:
        payload.message ||
        `${payload.name || this.defaultName} items created successfully`,
      status: payload.status || 201,
    };
    this.sendResponse(payload.res, response);
  }

  // For validation errors
  public badRequest(payload: {
    res: Response;
    errorType:
      | "queryValidation"
      | "bodyValidation"
      | "paramsValidation"
      | "headerValidation";
    errors: Record<string, any>;
    message?: string;
    status?: number;
  }): void {
    let defaultMessage: string;

    switch (payload.errorType) {
      case "queryValidation":
        defaultMessage = "Validation error: Invalid query parameters";
        break;
      case "bodyValidation":
        defaultMessage = "Validation error: Invalid request body";
        break;
      case "paramsValidation":
        defaultMessage = "Validation error: Invalid URL parameters";
        break;
      case "headerValidation":
        defaultMessage = "Validation error: Invalid headers";
        break;
      default:
        defaultMessage = "Validation error: Invalid request data";
    }

    const response: GErrorRespModel = {
      success: false,
      message: payload.message || defaultMessage,
      errors: payload.errors,
      status: payload.status || 400,
    };
    this.sendResponse(payload.res, response);
  }

  // For other error cases
  public internalServerError(payload: {
    res: Response;
    message?: string;
    code?: number | string;
    status?: number;
    err?: any;
  }): void {
    const response: GErrorRespModel = {
      success: false,
      message: payload.message || "An error occurred",
      err: payload.err,
      code: payload.code,
      status: payload.status || 400,
      internalServerError: true,
    };
    this.sendResponse(payload.res, response);
  }

  // For not found cases
  public notFound(payload: {
    res: Response;
    data?: any;
    name?: string;
    message?: string;
    status?: number;
  }): void {
    const response: GErrorRespModel & { data?: any } = {
      success: false,
      message:
        payload.message || `${payload.name || this.defaultName} not found`,
      status: payload.status || 404,
      notFound: true,
      data: payload.data ?? null,
    };
    this.sendResponse(payload.res, response);
  }

  public deleted(payload: {
    res: Response;
    data?: any;
    name?: string;
    message?: string;
    status?;
  }): void {
    const response: GItemRespModel<any> = {
      data: payload.data ?? null,
      success: true,
      message:
        payload.message ||
        `${payload.name || this.defaultName} deleted successfully`,
      status: payload.status || 200,
    };
    this.sendResponse(payload.res, response);
  }
}
