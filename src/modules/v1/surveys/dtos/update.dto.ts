import * as yup from "yup";
import { typeOfSurvey } from "../type";

export const UpdateSurveyDto = yup.object({
  title: yup.string().optional(),
  type: yup
    .string()
    .oneOf(Object.values(typeOfSurvey), "Invalid survey type")
    .optional(),
  // department: yup.string().optional(),
  endDate: yup.string().optional()
});

export type UpdateSurveyType = yup.InferType<typeof UpdateSurveyDto>;
