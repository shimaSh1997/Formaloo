import * as yup from "yup";
import { typeOfAnswer } from "../type";
import { optionCount } from "../../../../modules/v1/multipleChoiceConstraint/type";

export const UpdateQuestionDto = yup.object({
  questionText: yup.string().optional(),
  // answerType: yup
  //   .mixed<typeOfAnswer>()
  //   .oneOf(Object.values(typeOfAnswer))
  //   .optional(),

  is_required: yup.boolean().optional(),
  description: yup.string().max(500).optional(),
  options: yup.array().of(yup.string().max(500)).optional(),
  textConstraint: yup
    .object({
      minLength: yup.number().nullable(),
      maxLength: yup.number().nullable(),
    })
    .nullable()
    .optional(),
  numberConstraint: yup
    .object({
      minValue: yup.number().nullable(),
      maxValue: yup.number().nullable(),
    })
    .nullable()
    .optional(),

  maxSelectedOptions: yup
    .mixed<optionCount>()
    .oneOf(Object.values(optionCount))
    .nullable()
    .optional(),
});

export type UpdateQuestionType = yup.InferType<typeof UpdateQuestionDto>;
