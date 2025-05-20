import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";
import { SurveyEntity } from "../survey.entity";

export const surveyIdInParamsValidate = yup.object().shape({
  universalId: yup
    .string()
    .required()
    .uuid()
    .test("EXIST", "Survey not found", async (val, context) => {
      const surveyRepo = (await mainDatabase.getInstance()).getRepository(
        SurveyEntity
      );
      const { universalId } = context.parent;
      const surveyRaw = await surveyRepo.findOne({
        where: { universalId },
      });
      if (surveyRaw) {
        return true;
      } else {
        return false;
      }
    }),
});
