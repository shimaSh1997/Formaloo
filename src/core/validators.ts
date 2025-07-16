import { Request, Response, NextFunction } from "express";
import * as yup from "yup";
import { HttpResponse } from "./HttpResponse";

type ValidationSchema = yup.ObjectSchema<any>;

export function extractSwaggerParamsFromYup(
  description: yup.SchemaDescription,
  location: "query" | "path" | "body" | "header" = "query"
) {
  const swaggerParams: any[] = [];

  // Ensure we're dealing with an object schema
  if (
    description.type !== "object" ||
    typeof (description as any).fields !== "object"
  ) {
    return swaggerParams;
  }

  const fields = (description as any).fields as Record<
    string,
    {
      type?: string;
      oneOf?: any[];
      default?: any;
      tests?: { name: string }[];
    }
  >;

  for (const [key, fieldDesc] of Object.entries(fields)) {
    const param: any = {
      name: key,
      in: location,
      required: Array.isArray(fieldDesc.tests)
        ? fieldDesc.tests.some((t) => t.name === "required")
        : false,
      schema: {
        type: fieldDesc.type || "string",
      },
    };

    if (Array.isArray(fieldDesc.oneOf) && fieldDesc.oneOf.length > 0) {
      param.schema.enum = fieldDesc.oneOf;
    }

    if (fieldDesc.default !== undefined) {
      param.schema.default = fieldDesc.default;
    }

    swaggerParams.push(param);
  }

  return swaggerParams;
}

export const formattedErrors = (
  error: yup.ValidationError
): Record<string, any> =>
  error.inner.reduce((acc: any, curr: yup.ValidationError) => {
    const pathParts = curr.path.split(".");
    let nestedError = acc;

    pathParts.forEach((part, index) => {
      if (!nestedError[part]) {
        nestedError[part] = index === pathParts.length - 1 ? curr.message : {};
      }
      nestedError = nestedError[part];
    });

    return acc;
  }, {});

// Type guard for Yup ValidationError
export function isValidationError(error: any): error is yup.ValidationError {
  return error instanceof yup.ValidationError;
}
const httpResponse = new HttpResponse({ name: "" });
// Decorator for validating body
export function ValidateBody(
  schema: ValidationSchema,
  preLoad?: (req: Request, res: Response) => any
) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (
      req: Request,
      res: Response,
      next: NextFunction
    ) {
      try {
        const context = { currentUser: req.user };
        if (preLoad) Object.assign(context, { ...(await preLoad(req, res)) });
        await schema.validate(req.body, {
          abortEarly: false,
          stripUnknown: true,
          context,
        });
        return originalMethod.apply(this, [req, res, next]);
      } catch (error) {
        // console.log(error)
        if (isValidationError(error)) {
          httpResponse.badRequest({
            res,
            errorType: "bodyValidation",
            errors: formattedErrors(error),
            message: "body validation failed message", // optional
          });
        } else {
          console.log("error in ValidateBody(else):", error);
          httpResponse.internalServerError({
            res,
          });
        }
      }
    };
  };
}

// Decorator for validating params
export function ValidateParams(schema: ValidationSchema) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (
      req: Request,
      res: Response,
      next: NextFunction
    ) {
      try {
        await schema.validate(req.params, {
          abortEarly: false,
          stripUnknown: true,
        });
        return originalMethod.apply(this, [req, res, next]);
      } catch (error) {
        if (isValidationError(error)) {
          httpResponse.badRequest({
            res,
            errorType: "paramsValidation",
            errors: formattedErrors(error),
            message: "params validation failed message", // optional
          });
        } else {
          httpResponse.internalServerError({
            res,
          });
        }
      }
    };

    const desc = schema.describe();
    if (!target.constructor.paramMeta) target.constructor.paramMeta = {}; // Make sure it's on the constructor

    if (!target.constructor.paramMeta[propertyKey])
      target.constructor.paramMeta[propertyKey] = [];

    if (!target.paramMeta) target.paramMeta = {};
    if (!target.paramMeta[propertyKey]) target.paramMeta[propertyKey] = [];

    for (const [name, def] of Object.entries(desc.fields)) {
      const hasTests =
        typeof def === "object" &&
        "tests" in def &&
        Array.isArray((def as any).tests);

      target.constructor.paramMeta[propertyKey].push({
        name,
        in: "path",
        required: hasTests
          ? def.tests.some((t: any) => t.name === "required")
          : false,
        schema: { type: def.type || "string" },
      });
    }
  };
}

// Decorator for validating query
export function ValidateQuery(schema: ValidationSchema) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    // Auto-register Swagger query parameters
    const description = schema.describe();
    // console.log(description);
    const swaggerParams = extractSwaggerParamsFromYup(description, "query");

    target.constructor.queryMeta = target.constructor.queryMeta || {};
    target.constructor.queryMeta[propertyKey] = swaggerParams;

    // Register metadata for Swagger later
    // if(!target.constructor.query){
    // 	target.constructor.queryMeta = {}
    // }
    // target.queryMeta = target.queryMeta || {};
    target.constructor.queryMeta = target.constructor.queryMeta || {};
    target.constructor.queryMeta[propertyKey] = swaggerParams;

    // Runtime validation middleware
    const originalMethod = descriptor.value;
    descriptor.value = async function (
      req: Request,
      res: Response,
      next: NextFunction
    ) {
      try {
        await schema.validate(req.query, {
          abortEarly: false,
          stripUnknown: true,
        });
        return originalMethod.apply(this, [req, res, next]);
      } catch (error) {
        if (isValidationError(error)) {
          httpResponse.badRequest({
            res,
            errorType: "queryValidation",
            errors: formattedErrors(error),
            message: "query validation failed message", // optional
          });
        } else {
          httpResponse.internalServerError({
            res,
          });
        }
      }
    };
  };
}

export function ValidateHeaders(schema: ValidationSchema) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const description = schema.describe();
    const swaggerParams = extractSwaggerParamsFromYup(description, "header");
    if (!target.constructor.headerMeta) target.constructor.headerMeta = {};

    if (!target.constructor.headerMeta[propertyKey])
      target.constructor.headerMeta[propertyKey] = [];

    if (!target.headerMeta) target.headerMeta = {};
    if (!target.headerMeta[propertyKey]) target.headerMeta[propertyKey] = [];

    target.constructor.headerMeta = target.constructor.headerMeta || {};
    target.constructor.headerMeta[propertyKey] = swaggerParams;

    const originalMethod = descriptor.value;

    descriptor.value = async function (
      req: Request,
      res: Response,
      next: NextFunction
    ) {
      try {
        await schema.validate(req.headers, {
          abortEarly: false,
          stripUnknown: true,
        });
        return originalMethod.apply(this, [req, res, next]);
      } catch (error) {
        if (isValidationError(error)) {
          httpResponse.badRequest({
            res,
            errorType: "headerValidation",
            errors: formattedErrors(error),
          });
        } else {
          httpResponse.internalServerError({
            res,
          });
        }
      }
    };
  };
}
