import * as yup from "yup";
import { typeOfAnswer } from "../type";
import { SurveyEntity } from "../../../../modules/v1/surveys/survey.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import { optionCount } from "../../../../modules/v1/multipleChoiceConstraint/type";

// Main validation schema
export const CreateQuestionSchema = yup.object({
  questionText: yup.string().required("Question text is required"),
  answerType: yup
    .mixed<typeOfAnswer>()
    .oneOf(Object.values(typeOfAnswer))
    .required("answerType is required"),

  is_required: yup.boolean().optional(),
  description: yup.string().optional(),
  // order: yup.number().optional(),
  surveyId: yup
    .string()
    .uuid("must be a valid uuid")
    .required()
    .test("exists", "survey does not exist", async (val) => {
      console.log(val);
      const surveyRepo = (await mainDatabase.getInstance()).getRepository(
        SurveyEntity
      );
      const survey = await surveyRepo.findOneBy({ universalId: val });
      return !!survey;
    }),

  options: yup
    .array()
    .of(yup.string().min(1, "Option text cannot be empty"))
    .when("answerType", {
      is: typeOfAnswer.MULTIPLE_CHOICE,
      then: (schema) =>
        schema
          .min(1, "At least one option is required")
          .required("Options are required"),
      otherwise: (schema) => schema.optional().nullable(),
    }),

  textConstraint: yup
    .object({
      minLength: yup.number(),
      maxLength: yup.number(),
    })
    .when("answerType", {
      is: typeOfAnswer.TEXT,
      then: (schema) =>
        schema.required("Text constraint is required for TEXT type"),
      otherwise: (schema) => schema.optional().strip(),
    }),

  // textConstraint: yup
  //   .object({
  //     minLength: yup.number(),
  //     maxLength: yup.number(),
  //   })
  //   .nullable()
  //   .test(
  //     "required-if-text",
  //     "Text constraint is required for TEXT type",
  //     (value, context) => {
  //       // console.log(context);
  //       const { answerType } = context.parent;
  //       console.log(answerType);
  //       if (answerType === typeOfAnswer.TEXT) {
  //         console.log("errrr");
  //         return !!(value && Object.keys(value).length);
  //       }
  //       return true;
  //     }
  //   ),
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

  maxSelectedOptions: yup
    .mixed<optionCount>()
    .oneOf(Object.values(optionCount), "Invalid value for max selected options")
    .when("answerType", {
      is: typeOfAnswer.MULTIPLE_CHOICE,
      then: (schema) =>
        schema.required(
          "Multiple choice constraint (Option count) is required for MULTIPLE_CHOICE type"
        ),
      otherwise: (schema) => schema.optional().nullable(),
    }),
  // maxSelectedOptions: yup
  //   .mixed<optionCount>()
  //   .oneOf(Object.values(optionCount))
  //   .test(
  //     "required-if-multiple-choice",
  //     "Multiple choice constraint(Option count) is required for MULTIPLE_CHOICE type",
  //     (value, context) => {
  //       const { answerType } = context.parent;
  //       if (answerType === typeOfAnswer.MULTIPLE_CHOICE) {
  //         console.log(
  //           "log in multiple::",
  //           !!(value && Object.keys(value).length)
  //         );
  //         return !!(value && Object.keys(value).length);
  //       }
  //       return true;
  //     }
  //   ),

  // multipleChoiceConstraint: yup
  //   .object({
  //     maxSelectedOption: yup.number(),
  //   })
  //   .test(
  //     "required-if-multiple-choice",
  //     "Multiple choice constraint is required for MULTIPLE_CHOICE type",
  //     (value, context) => {
  //       const { answerType } = context.parent;
  //       if (answerType === typeOfAnswer.MULTIPLE_CHOICE) {
  //         console.log(
  //           "log in multiple::",
  //           !!(value && Object.keys(value).length)
  //         );
  //         return !!(value && Object.keys(value).length);
  //       }
  //       return true;
  //     }
  //   ),
});

export type CreateQuestionDto = yup.InferType<typeof CreateQuestionSchema>;
