import { Request, Response, NextFunction } from 'express';
import * as yup from 'yup';
import { HttpResponse } from './HttpResponse';

type ValidationSchema = yup.ObjectSchema<any>;

export const formattedErrors = (error: yup.ValidationError): Record<string, any> =>
	error.inner.reduce((acc: any, curr: yup.ValidationError) => {
		const pathParts = curr.path.split('.');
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
const httpResponse = new HttpResponse({ name: '' });
// Decorator for validating body
export function ValidateBody(
	schema: ValidationSchema,
	preLoad?: (req: Request, res: Response) => any,
) {
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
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
				if (isValidationError(error)) {
					httpResponse.badRequest(res, 'bodyValidation', formattedErrors(error));
				} else {
					console.log('error in ValidateBody(else):', error);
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
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
			try {
				await schema.validate(req.params, {
					abortEarly: false,
					stripUnknown: true,
				});
				return originalMethod.apply(this, [req, res, next]);
			} catch (error) {
				if (isValidationError(error)) {
					httpResponse.badRequest(res, 'paramsValidation', formattedErrors(error));
				} else {
					httpResponse.internalServerError({
						res,
					});
				}
			}
		};
	};
}

// Decorator for validating query
export function ValidateQuery(schema: ValidationSchema) {
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
			try {
				await schema.validate(req.query, {
					abortEarly: false,
					stripUnknown: true,
				});
				return originalMethod.apply(this, [req, res, next]);
			} catch (error) {
				if (isValidationError(error)) {
					httpResponse.badRequest(res, 'queryValidation', formattedErrors(error));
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
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
			try {
				await schema.validate(req.headers, {
					abortEarly: false,
					stripUnknown: true,
				});
				return originalMethod.apply(this, [req, res, next]);
			} catch (error) {
				if (isValidationError(error)) {
					httpResponse.badRequest(res, 'headerValidation', formattedErrors(error));
				} else {
					httpResponse.internalServerError({
						res,
					});
				}
			}
		};
	};
}
