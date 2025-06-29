import * as yup from "yup";

export const CreateRefrenceConnectorDto = yup.object({
  cellphoneNumber: yup.array().of(yup.string().required()).required(),
  target: yup.string().required(),
  targetId: yup.string().required(),
  surveyId: yup.string().uuid().required(),
});

export type CreateRefrenceConnectorType = yup.InferType<
  typeof CreateRefrenceConnectorDto
>;
