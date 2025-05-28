import { optionCount } from "../../../../modules/v1/multipleChoiceConstraint/type";
import * as yup from "yup";
import { typeOfAnswer } from "../type";

export const patchQuestionValidator = yup.object().shape({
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
export type PatchQuestionDto = yup.InferType<typeof patchQuestionValidator>;
