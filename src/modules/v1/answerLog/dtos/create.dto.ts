import * as yup from "yup";

export const CreateAnswerLogDto = yup.object({
  questionId: yup.string().uuid().required("Question ID is required"),
  answerOptionId: yup.string().uuid().nullable(),
  answerText: yup.string().nullable(),
});

export const createAnswerLogListDto = yup.object().shape({
  answers: yup.array().of(CreateAnswerLogDto).required(),
  surveyId: yup.string().uuid().required("survey ID is required"),
  cellphoneNumber: yup.string().required("cell phone number is required"),
});
export interface AnswerLogInput {
  questionId: string;
  answerOptionId: string | null;
  answerText: string | null;
  surveyId: string;
  cellphoneNumber: string;
  answererId?: string;
}
export type CreateAnswerLogType = yup.InferType<typeof CreateAnswerLogDto>;
export type createAnswerLogListType = yup.InferType<
  typeof createAnswerLogListDto
>;
