import * as yup from "yup";

export const CreateAnswerLogDto = yup.object({
  userId: yup.string().uuid().required("User ID is required"),
  questionId: yup.string().uuid().required("Question ID is required"),
  answerOptionId: yup.string().uuid().nullable(),
  answerText: yup.string().nullable(),
});

export type CreateAnswerLogType = yup.InferType<typeof CreateAnswerLogDto>;
