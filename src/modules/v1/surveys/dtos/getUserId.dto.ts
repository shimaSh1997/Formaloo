import * as yup from "yup";

export const GetUserIdDto = yup.object({
  "userId": yup.string().required(),
});

// export const GetBySurveyId = yup.object({
//   surveyId: yup.string().required("surveyId is required"),
// });

// export type GetBySurveyIdType = yup.InferType<typeof GetBySurveyId>;
export type GetUserIdType = yup.InferType<typeof GetUserIdDto>;
