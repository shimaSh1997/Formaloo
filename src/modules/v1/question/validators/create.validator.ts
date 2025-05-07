import * as yup from "yup";
import { typeOfAnswer } from "../type";

// Main validation schema
export const CreateQuestionSchema = yup.object({
  text: yup.string().required("Question text is required"),
  answerType: yup
    .mixed<typeOfAnswer>()
    .oneOf(Object.values(typeOfAnswer))
    .required("answerType is required"),

  is_required: yup.boolean().optional(),
  description: yup.string().optional(),
  order: yup.number().optional(),
  // surveyId: yup.string().uuid().required(),

  options: yup
    .array()
    .of(yup.string().min(1, "Option text cannot be empty"))
    .when("answerType", {
      is: typeOfAnswer.MULTIPLE_CHOICE,
      then: (schema) =>
        schema
          .min(1, "At least one option is required")
          .required("Options are required"),
      otherwise: (schema) => schema.notRequired(),
    }),

  textConstraint: yup
    .object({
      minLength: yup.number().min(0),
      maxLength: yup.number().min(1),
    })
    .test(
      "required-if-text",
      "Text constraint is required for TEXT type",
      (value, context) => {
        // console.log(context);
        const { answerType } = context.parent;
        if (answerType === typeOfAnswer.TEXT) {
          return false;
        }
        return true;
      }
    ),
  numberConstraint: yup
    .object({
      min: yup.number(),
      max: yup.number(),
    })
    .test(
      "required-if-number",
      "Number constraint is required for NUMBER type",
      (value, context) => {
        const { answerType } = context.parent;
        if (answerType === typeOfAnswer.NUMBER) {
          console.log(!!(value && Object.keys(value).length));
          return !!(value && Object.keys(value).length);
        }
        return true;
      }
    ),

  multipleChoiceConstraint: yup
    .object({
      minChoice: yup.number().min(1),
      maxChoice: yup.number().min(1),
    })
    .test(
      "required-if-multiple-choice",
      "Multiple choice constraint is required for MULTIPLE_CHOICE type",
      (value, context) => {
        const { answerType } = context.parent;
        if (answerType === typeOfAnswer.MULTIPLE_CHOICE) {
          console.log(!!(value && Object.keys(value).length));
          return !!(value && Object.keys(value).length);
        }
        return true;
      }
    ),
});

export type CreateQuestionDto = yup.InferType<typeof CreateQuestionSchema>;
