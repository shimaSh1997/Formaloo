import * as yup from "yup";
import { typeOfAnswer } from "../type";
import { SurveyEntity } from "../../../../modules/v1/surveys/survey.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import { optionCount } from "../../../../modules/v1/multipleChoiceConstraint/type";

// Main validation schema
export const CreateQuestionSchema = yup
  .object({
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
      .when("answerType", {
        is: (val) =>
          val === typeOfAnswer.MULTIPLE_CHOICE ||
          val === typeOfAnswer.SINGLE_CHOICE,
        then: (schema) =>
          schema
            .required("Options are required")
            .min(1, "At least one option is required")
            .of(
              yup
                .string()
                .test(
                  "non-empty-option",
                  "Option text cannot be empty",
                  (value) => value !== undefined && value.trim() !== ""
                )
            ),
        otherwise: (schema) =>
          schema
            .optional()
            .nullable()
            .test(
              "empty-if-not-multiple-choice",
              "Only empty strings are allowed in options for non-MULTIPLE_CHOICE types",
              function (value) {
                if (!value) return true; // null or undefined → OK

                const allEmpty = value.every((opt) => opt === "");
                if (!allEmpty) {
                  throw this.createError({
                    message:
                      "Only empty strings are allowed in 'options' for TEXT question types",
                  });
                }

                return true;
              }
            ),
      })
      .strict(),

    textConstraint: yup
      .object({
        minLength: yup.number().nullable(),
        maxLength: yup.number().nullable(),
      })
      .nullable()
      .test(
        "required-if-text",
        "Text constraint is required for TEXT type",
        (value, context) => {
          // console.log(context);
          const { answerType } = context.parent;
          console.log(answerType);
          if (answerType === typeOfAnswer.TEXT) {
            console.log("errrr");
            return !!(value && Object.keys(value).length);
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
    maxSelectedOptions: yup
      .mixed<optionCount>()
      .oneOf(Object.values(optionCount), "Invalid value for max selected options")
      .test(
        "must-be-null-if-not-multiple-choice",
        "maxSelectedOptions must be null or omitted for non-MULTIPLE_CHOICE types",
        function (value) {
          const { answerType } = this.parent;

          if (
            answerType !== typeOfAnswer.MULTIPLE_CHOICE &&
            answerType !== typeOfAnswer.SINGLE_CHOICE &&
            value !== undefined &&
            value !== null
          ) {
            return false; // Not allowed at all
          }

          if (
            answerType === typeOfAnswer.SINGLE_CHOICE &&
            value !== null &&
            value !== undefined
          ) {
            // ❌ Error: Should be null or not present
            throw new yup.ValidationError(
              "maxSelectedOptions must be null or omitted for SINGLE_CHOICE",
              value,
              this.path
            );
          }

          return true;
        }
      )
      .when("answerType", {
        is: typeOfAnswer.MULTIPLE_CHOICE,
        then: (schema) =>
          schema.required(
            "Multiple choice constraint (Option count) is required for MULTIPLE_CHOICE type"
          ),
        otherwise: (schema) => schema.nullable().optional(),
      }),
  })
  .strict(true);

export type CreateQuestionDto = yup.InferType<typeof CreateQuestionSchema>;
