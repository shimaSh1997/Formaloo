import * as yup from "yup";
import { typeOfSurvey } from "../type";

// Main validation schema
export const CreateSurveySchema = yup.object({
  title: yup.string().required(),
  type: yup
    .string()
    .oneOf(Object.values(typeOfSurvey), "Invalid survey type")
    .required(),
  // department: yup.string().required(),
  endDate: yup.date().required("Date is required"),
  // url: yup.string().required(),
});

export type CreateSurveyDto = yup.InferType<typeof CreateSurveySchema>;
