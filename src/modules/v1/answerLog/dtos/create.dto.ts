import * as yup from "yup";

export const CreateAnswerLogDto = yup.object({
  // creatorId: yup.string().uuid().required("User ID is required"),
  questionId: yup.string().uuid().required("Question ID is required"),
  surveyId: yup.string().uuid().required("survey ID is required"),
  answerOptionId: yup.string().uuid().nullable(),
  answerText: yup.string().nullable(),
});

export const createAnswerLogListDto = yup.object().shape({
  answers: yup.array().of(CreateAnswerLogDto).required(),
});

export type CreateAnswerLogType = yup.InferType<typeof CreateAnswerLogDto>;
export type createAnswerLogListType = yup.InferType<
  typeof createAnswerLogListDto
>;
