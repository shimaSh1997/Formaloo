import * as yup from "yup";
import { typeOfAnswer } from "../type";

// Constraint schemas
const textConstraintSchema = yup.object({
  minLength: yup.number().min(0),
  maxLength: yup.number().min(1),
});

const numberConstraintSchema = yup.object({
  min: yup.number(),
  max: yup.number(),
});

const multipleChoiceConstraintSchema = yup.object({
  minChoice: yup.number().min(1),
  maxChoice: yup.number().min(1),
});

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
  surveyId: yup.string().uuid().required(),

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
    
  textConstraint: yup.object().when("answerType", {
    is: typeOfAnswer.TEXT,
    then: () => textConstraintSchema.required("text constraint is requiered"),
    otherwise: () => yup.mixed().notRequired(),
  }),

  numberConstraint: yup.object().when("answerType", {
    is: typeOfAnswer.NUMBER,
    then: () =>
      numberConstraintSchema.required("Number constraint is required"),
    otherwise: () => yup.mixed().notRequired(),
  }),

  multipleChoiceConstraint: yup.object().when("answerType", {
    is: typeOfAnswer.MULTIPLE_CHOICE,
    then: () =>
      multipleChoiceConstraintSchema.required(
        "Multiple choice constraint is required"
      ),
    otherwise: () => yup.mixed().notRequired(),
  }),
});

export type CreateQuestionDto = yup.InferType<typeof CreateQuestionSchema>;
