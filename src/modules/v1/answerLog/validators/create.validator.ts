import { QuestionEntity } from "../../../../modules/v1/question/question.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";
import { typeOfSurvey } from "../../../../modules/v1/surveys/type";
import { SurveyEntity } from "../../../../modules/v1/surveys/survey.entity";

// Main validation schema
export const CreateAnswerLogSchema = yup.object({
  // TODO => add test check from database

  questionId: yup
    .string()
    .uuid("must be a valid uuid")
    .required("question id is required"),
  // .test("exists", "question does not exist", async (val) => {
  //   console.log(val);
  //   const questionRepo = (await mainDatabase.getInstance()).getRepository(
  //     QuestionEntity
  //   );
  //   const question = await questionRepo.findOneBy({ universalId: val });
  //   return !!question;
  // }),
  answerText: yup
    .string()
    .optional()
    .test("validate-answer-text", async (val, context) => {
      console.log(context.parent.questionId);
      const questionRepo = (await mainDatabase.getInstance()).getRepository(
        QuestionEntity
      );
      const { questionId } = context.parent;

      // console.log(questionRepo);
      const questionRaw = await questionRepo.findOne({
        where: { universalId: questionId },
      });
      const { answerType } = questionRaw;
      const isTextAllowed =
        answerType === "TEXT" ||
        answerType === "NUMBER" ||
        answerType === "DATE";

      const isChoiceAllowed =
        answerType === "SINGLE_CHOICE" || answerType === "MULTIPLE_CHOICE";

      if (isTextAllowed && val === undefined) {
        return context.createError({
          message: "Answer text is required for TEXT/NUMBER/DATE questions",
        });
      }

      if (isChoiceAllowed && val !== null && val !== undefined) {
        return context.createError({
          message:
            "Answer text must be null for SINGLECHOICE/MULTIPLECHOICE questions",
        });
      }

      return true;
    }),

  answerOptionId: yup
    .number()
    .integer()
    // .uuid("Must be a valid uuid")
    .nullable()
    .optional()
    .test("validate-answer-option", async (val, context) => {
      const questionRepo = (await mainDatabase.getInstance()).getRepository(
        QuestionEntity
      );
      const { questionId } = context.parent;
      const questionRaw = await questionRepo.findOne({
        where: { universalId: questionId },
      });
      const { answerType } = questionRaw;
      const isChoiceAllowed =
        answerType === "SINGLE_CHOICE" || answerType === "MULTIPLE_CHOICE";

      if (isChoiceAllowed && !val) {
        return context.createError({
          message:
            "Answer option is required for SINGLECHOICE/MULTIPLECHOICE questions",
        });
      }
      return true;
    }),
});
export const answerLogListWrappedSchema = yup.object().shape({
  answers: yup.array().of(CreateAnswerLogSchema).required(),
  // TODO => add test check from database
  surveyId: yup
    .string()
    .uuid()
    .required("must be a valid uuid")
    .required("survey id is required"),

  cellphoneNumber: yup
    .string()
    // Add basic validation first
    .nullable()
    .when("surveyId", {
      is: (surveyId) => surveyId, // Only validate if surveyId exists
      then: (schema) =>
        schema.test("validate-cellphone", async function (val) {
          const { surveyId } = this.parent;

          try {
            const surveyRepo = (await mainDatabase.getInstance()).getRepository(
              SurveyEntity
            );
            const survey = await surveyRepo.findOneBy({
              universalId: surveyId,
            });

            if (!survey) {
              return this.createError({
                message: "Survey not found",
                path: "surveyId", // Point to surveyId field instead
              });
            }

            if (survey.type === typeOfSurvey.PERSONAL) {
              if (!val) {
                return this.createError({
                  message: "Cellphone is required for personal surveys",
                  path: "cellphoneNumber",
                });
              }

              // Add additional validation if needed
              if (!/^09\d{9}$/.test(val)) {
                return this.createError({
                  message: "Invalid Iranian mobile number format",
                  path: "cellphoneNumber",
                });
              }
            } else {
              // For non-personal surveys, cellphone should be null/undefined
              if (val) {
                return this.createError({
                  message:
                    "Cellphone should not be provided for non-personal surveys",
                  path: "cellphoneNumber",
                });
              }
            }

            return true;
          } catch (error) {
            console.error("Validation error:", error);
            return this.createError({
              message: "Error validating cellphone number",
              path: "cellphoneNumber",
            });
          }
        }),
      otherwise: (schema) => schema, // Skip validation if no surveyId
    }),
});

// export type CreateAnswerLogDto = yup.InferType<typeof CreateAnswerLogSchema>;
export type AnswerLogListDto = yup.InferType<typeof answerLogListWrappedSchema>;
