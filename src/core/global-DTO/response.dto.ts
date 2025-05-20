// response.dto.ts
export interface IError {
    err?: string | object | boolean;
    code?: number | string;
    internalServerError?: boolean;
    notFound?: boolean;
    success?: boolean;
  }
  
  export interface GItemsRespModel<T> extends IError {
    data: T[];
    total?: number;
    pagination?: any;
    message?: string;
    status?: number;
  }
  
  export interface GInsertRespModel<T> extends IError {
    data: T | {};
    created: boolean;
    message?: string;
    status?: number;
  }
  
  export interface GInsertMultipleRespModel<T> extends IError {
    data: T[];
    created: boolean;
    message?: string;
    status?: number;
  }
  
  export interface GItemRespModel<T> extends IError {
    data: T | {};
    message?: string;
    status?: number;
  }
  
  export interface GErrorRespModel extends IError {
    message: string;
    status?: number;
    errors?: Record<string, any>;
    data?: any
  }