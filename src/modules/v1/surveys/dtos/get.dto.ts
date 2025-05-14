import * as yup from "yup";

export const GetSurveyDto = yup.object({
  universalId: yup.string().required(),
});

// export const GetBySurveyId = yup.object({
//   surveyId: yup.string().required("surveyId is required"),
// });

// export type GetBySurveyIdType = yup.InferType<typeof GetBySurveyId>;
export type GetSurveyType = yup.InferType<typeof GetSurveyDto>;
