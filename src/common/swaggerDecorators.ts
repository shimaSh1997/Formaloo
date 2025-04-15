// import { boolean } from "yup";
// import { HttpMethod } from "./decorators";
// import { ScriptTarget } from "typescript";
// import { error } from "node:console";
// import { Router } from "express";


// export const DEFINITIONS: any = {};



// let DEFINITION: any = {};

// export function Definition() {
//     return function <T extends { new(...args: any[]): {} }>(constructor: T) {
//         DEFINITIONS[constructor.name] = {
//             name: constructor.name,
//             type: "object",
//             ...DEFINITION
//         };
//         DEFINITION = {};
//     }
// }
// function getDefinition (propertyKey:string):any{

//     return DEFINITIONS[propertyKey];

// }

// function toSwaggerRef(ref: any) {
//     if (ref.charAt) return ref;
//     const definition = DEFINITIONS[ref.name];
//     return `#/definitions/${definition.name}`;
//     // return definition;
// }

// export interface ApiPropertyProps {
//     required?: boolean
//     type: string
//     example?: any
//     items?: { $ref?: any ,type?:string , required?:boolean}
// }

// export function ApiProperty(props: ApiPropertyProps) {
//     return function (_target: any, propertyKey: string) {
//         if (!DEFINITION.required) DEFINITION.required = [];
//         if (!DEFINITION.properties) DEFINITION.properties = {};
//         if (props.required) DEFINITION.required.push(propertyKey);
//         if (props.items?.$ref) props.items.$ref = toSwaggerRef(props.items.$ref);

//         DEFINITION.properties = { ...DEFINITION.properties, [propertyKey]: props };
//     }
// }

// export let RESPONSES: any = {};
// export interface ResponseProps {
//     content: string,
//     status: string,
//     schemaData?: { $ref: any }, 
//     responseDto: any,
//     discription: string,
// }

// export function ApiResponse(props: ResponseProps) {
    

//     return (_target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
//         let { schemaData,  content , responseDto , status, discription} = props;
//         let response = getDefinition(responseDto.name)

//         if(!RESPONSES[propertyKey]) RESPONSES[propertyKey] = {}

//         if (schemaData?.$ref) {
//             schemaData = toSwaggerRef(schemaData.$ref);
//             response.properties.data = {'type':'object', '$ref':schemaData}
//         }

//         let paginationRef = response.properties?.pagination?.items?.$ref
//         if (paginationRef){
//             paginationRef = toSwaggerRef(paginationRef)
//             response.properties.pagination = {'type':'object', '$ref':paginationRef}
//         } 
//         RESPONSES[propertyKey][status] = {

//             description: discription,
//             content: {
//                 [content]:{
//                     'schema':{
//                         type: 'object',
//                         properties: response.properties,
//                         required: response.required,
//                     }   
//                 }    
//             }
//         }
//     }

// }


// export function getDefinitions(): any {
//     return Object.values(DEFINITIONS).reduce(
//         function (acc: any, cur: any) {
//             return { ...acc, [cur.name]: cur }
//         },
//         {}
//     );
// }