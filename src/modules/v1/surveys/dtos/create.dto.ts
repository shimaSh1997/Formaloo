import * as yup from "yup";

export const CreateSurveyDto = yup.object({
  title: yup.string().required(),
  type: yup.string().required(),
  department: yup.string().required(),
  url: yup.string().required(),
});

export type CreateSurveyType = yup.InferType<typeof CreateSurveyDto>;

// import { IsNotEmpty, IsString } from "class-validator";
// export class CreateSurveyDto {
//   @IsString()
//   @IsNotEmpty()
//   surveyId: string;

//   @IsString()
//   @IsNotEmpty()
//   title: string;

//   @IsString()
//   @IsNotEmpty()
//   type: string;

//   @IsString()
//   @IsNotEmpty()
//   department: string;

//   @IsString()
//   @IsNotEmpty()
//   url: string;
// }
