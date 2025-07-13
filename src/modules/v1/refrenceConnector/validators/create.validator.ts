import { SurveyEntity } from "../../../../modules/v1/surveys/survey.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";

// Main validation schema
export const CreateRefrenceConnectorSchema = yup.object({
//   surveyId: yup
//     .string()
//     .required()
//     .uuid()
//     .test("EXIST", "Survey not found", async (val, context) => {
//       const surveyRepo = (await mainDatabase.getInstance()).getRepository(
//         SurveyEntity
//       );
//       const { universalId } = context.parent;
//       const surveyRaw = await surveyRepo.findOne({
//         where: { universalId },
//       });
//       if (surveyRaw) {
//         if (surveyRaw.type === "PUBLIC") {
//           await surveyRepo.findOne({ where: { } });
//         }
//       } else {
//         return false;
//       }
//     }),
});

export type CreateRefrenceConnectorDto = yup.InferType<
  typeof CreateRefrenceConnectorSchema
>;
