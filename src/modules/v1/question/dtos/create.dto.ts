import * as yup from "yup";
import { typeOfAnswer } from "../type";
import { optionCount } from "../../../../modules/v1/multipleChoiceConstraint/type";

export const CreateQuestionDto = yup.object({
  questionText: yup.string().required("Question text is required"),
  answerType: yup
    .mixed<typeOfAnswer>()
    .oneOf(Object.values(typeOfAnswer))
    .required("Answer type is required"),

  is_required: yup.boolean().default(false),

  description: yup.string().max(500).required("Description is required"),

  // order: yup.number().integer().min(0).required("Order is required"),

  surveyId: yup.string().uuid().required("Survey ID is required"),

  // Optional: Accept an array of option texts if it's a multiple-choice question
  options: yup.array().of(yup.string().max(500)).optional(),

  // Optional: Include constraint objects for validation (if needed)
  textConstraint: yup
    .object({
      minLength: yup.number().nullable(),
      maxLength: yup.number().nullable(),
    })
    .nullable(),

  numberConstraint: yup
    .object({
      minValue: yup.number().nullable(),
      maxValue: yup.number().nullable(),
    })
    .nullable(),

  maxSelectedOptions: yup
    .mixed<optionCount>()
    .oneOf(Object.values(optionCount))
    .nullable(),
  // multipleChoiceConstraint: yup
  //   .object({
  //     maxSelectedOption: yup.number().nullable(),
  //   })
  //   .nullable(),
});

export type CreateQuestionType = yup.InferType<typeof CreateQuestionDto>;
