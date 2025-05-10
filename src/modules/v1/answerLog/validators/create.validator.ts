import { QuestionEntity } from "../../../../modules/v1/question/question.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";

// Main validation schema
export const CreateAnswerLogSchema = yup.object({
  questionId: yup
    .string()
    .uuid("must be a valid uuid")
    .required("question id is required"),

  answerText: yup
    .string()
    .optional()
    .test("have-answer-text", async (val, context) => {
      console.log(context.parent.questionId);
      const questionRepo = (await mainDatabase.getInstance()).getRepository(
        QuestionEntity
      );
      console.log(questionRepo)
    //   const query = await questionRepo.findOne({})
      
      return false;
    }),
});

export type CreateAnswerLogDto = yup.InferType<typeof CreateAnswerLogSchema>;
