import * as yup from "yup";

export const CreateQuestionOptionDto = yup.object({
  questionId: yup.string().uuid().required("Survey ID is required"),
  textOption: yup.string().required("text option is required"),
});

export type CreateQuestionOptionType = yup.InferType<typeof CreateQuestionOptionDto>;
