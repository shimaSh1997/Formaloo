import * as yup from "yup";
import { typeOfSurvey } from "../type";

export const patchSurveyValidator = yup.object().shape({
  title: yup.string().optional(),
  type: yup
    .string()
    .oneOf(Object.values(typeOfSurvey), "Invalid survey type")
    .optional(),
  // department: yup.string().optional(),
  endDate: yup.date().optional(),
  // url: yup.string().optional(),
});
export type PatchSurveyDto = yup.InferType<typeof patchSurveyValidator>;
