import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";
import { QuestionEntity } from "../question.entity";

export const questionIdInParamsValidate = yup.object().shape({
  questionId: yup
    .string()
    .required('ffff')
    .uuid()
    .test("EXIST", "Question not found", async (val, context) => {
      const questionRepo = (await mainDatabase.getInstance()).getRepository(
        QuestionEntity
      );
      const { universalId } = context.parent;
      const questionRaw = await questionRepo.findOne({
        where: { universalId },
      });
      if (questionRaw) {
        return true;
      } else {
        return false;
      }
    }),
});
