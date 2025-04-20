import * as yup from "yup";

export const GetSurveyDto = yup.object({
  universalId: yup.string().required(),
});

export type GetSurveyType = yup.InferType<typeof GetSurveyDto>;
