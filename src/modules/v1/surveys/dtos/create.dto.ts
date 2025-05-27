import * as yup from "yup";
import { typeOfSurvey } from "../type";

export const CreateSurveyDto = yup.object({
  title: yup.string().required(),
  type: yup
    .string()
    .oneOf(Object.values(typeOfSurvey), "Invalid survey type")
    .required("Type is required"),
  // department: yup.string().required(),
  endDate: yup.date().required('Date is required'),
  // url: yup.string().required(),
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
