// import { IsNotEmpty, IsString, IsNumber, IsBoolean } from "class-validator";
// // import { ApiProperty , Definition } from '../swaggerDecorators';
// import { PaginationDto } from "./paginationDto.dto";

// @Definition()
// export class notFoundDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: true,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class internalServerErrorDto {
//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class successDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class foundedDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//     items: { $ref: PaginationDto },
//   })
//   pagination: PaginationDto;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class createdDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: true,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class updatedDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: true,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class deletedDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: true,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class unAthorizedDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }

// @Definition()
// export class badRequestDto {
//   @IsNotEmpty()
//   @ApiProperty({
//     required: true,
//     type: "object",
//   })
//   data: any;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "array",
//     items: {
//       type: "string",
//       required: false,
//     },
//   })
//   errors: string[];

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   internalServerError: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   notFound: boolean;

//   @IsNotEmpty()
//   @IsBoolean()
//   @ApiProperty({
//     required: true,
//     type: "boolean",
//     example: false,
//   })
//   sucsses: boolean;

//   @IsNotEmpty()
//   @IsString()
//   @ApiProperty({
//     required: true,
//     type: "string",
//   })
//   message: string;
// }
