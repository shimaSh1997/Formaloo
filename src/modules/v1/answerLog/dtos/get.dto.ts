import * as yup from "yup";

export const GetAnswerLogDto = yup.object({
  title: yup.string().required()
});

export type GetAnswerLogTypeType = yup.InferType<typeof GetAnswerLogDto>;