import { Request, Response, NextFunction } from 'express';
import * as yup from 'yup';
import { HttpResponse } from './HttpResponse';
import { spec } from 'node:test/reporters';
import { log } from 'node:console';

type ValidationSchema = yup.ObjectSchema<any>;
export let PARAMETERS = {}
export let REQUESTBODIES = {}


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

export const typeOfErrors = (error: yup.ValidationError) => {
	const types = [];
	error.inner.forEach((element) => {
		types.push(element.type);
	});
	return types;
};

function getPropertiesFromSchema (schema: any){
	
	let prop = {}
	let fields = {... schema['fields']};
	for (var field in fields) {

		let properties:any ;
		let fieldObj = fields[field];
		
		prop[field] = {

			type: fieldObj['type'],
			required: !fieldObj['spec'].optional,
		}

		if ( fieldObj?.type == 'mixed') {
			prop[field].type = 'string';
			prop[field].enum =  Array.from(fieldObj._whitelist)	
		}
		if ( fieldObj.type == 'array') {

			if (fieldObj.innerType?.fields){

				properties = getPropertiesFromSchema(fieldObj.innerType);
			}
			if (properties == undefined) {
				prop[field].items = {
					type: fieldObj?.innerType?.type,
					required: ! fieldObj?.innerType['spec'].optional
				}

			} else {
				prop[field].items = {
					type: 'object',
					properties: properties
				}
			}	
		}
		if (  fieldObj.type == 'object' ) {
			properties = getPropertiesFromSchema(fieldObj)
			prop[field].properties = properties
		}
	}
	return prop

}

// Type guard for Yup ValidationError
function isValidationError(error: any): error is yup.ValidationError {
	return error instanceof yup.ValidationError;
}
const httpResponse = new HttpResponse({ name: '' });
// Decorator for validating body
export function ValidateBody(schema: ValidationSchema) {
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
			try {
				await schema.validate(req.body, {
					abortEarly: false,
					strict: true,
				});
				return originalMethod.apply(this, [req, res, next]);
			} catch (error) {
				console.log(error)
				if (isValidationError(error)) {
					const types = typeOfErrors(error);
					if (types.includes('exist'))
						httpResponse.badRequest(res, 'bodyValidation', formattedErrors(error), 404);
					else if (types.includes('unique'))
						httpResponse.badRequest(res, 'bodyValidation', formattedErrors(error), 409);
					else httpResponse.badRequest(res, 'bodyValidation', formattedErrors(error));
				}  else {
					httpResponse.internalServerError({
						res,
					});
				}
			}
		};


		let required = [];
		REQUESTBODIES[propertyKey] = {
			// description: "this is description",
			content:{
				'application/json':{
					'schema': {
						type: schema.type,
						properties: getPropertiesFromSchema(schema),
						required: required
					}
					
				}
			}
		}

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
		
		let properties = []
		Object.getOwnPropertyNames(schema.fields).forEach((field)=>{
			properties.push(
				{
					'in': 'path',
					name: field,
					'schema':{	 type: schema.fields[field]['type'],},
				}
			) 

		})
		
		PARAMETERS[propertyKey] = {	
			path:{
				properties: properties,	
			}
						
		}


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

		let properties = []
		Object.getOwnPropertyNames(schema.fields).forEach((field)=>{
			properties.push(
				{
					'in': 'query',
					name: field,
					'schema':{	 type: schema.fields[field]['type'],},
				}
			) 
		})
		PARAMETERS[propertyKey] = PARAMETERS[propertyKey] || {}
		PARAMETERS[propertyKey].query = {  properties: properties  }
		

	};
}

export function ValidateHeaders(schema: ValidationSchema) {
	return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
		const originalMethod = descriptor.value;

		descriptor.value = async function (req: Request, res: Response, next: NextFunction) {
			try {
				await schema.validate(req.headers, {
					abortEarly: false,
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
		//for swagger creation
		if (!target.headerSchemas) {
			target.headerSchemas = [];
		}

		target.headerSchemas.push( 
			{	headerSchemas: schema, 
				fields: schema.fields,
				propertyKey: propertyKey, 
			}
		);
	};
}
