import * as yup from "yup";

export const CreateRefrenceConnectorDto = yup.object({
  exclusive: yup.array().of(yup.string().required()).optional(),
  url: yup.string().optional(),
  target: yup.string().required(),
  targetId: yup.string().required(),
  surveyId: yup.string().uuid().required(),
  name: yup.string().optional(),
  family: yup.string().optional(),
  cellPhone: yup.string().optional(),
});

export type CreateRefrenceConnectorType = yup.InferType<
  typeof CreateRefrenceConnectorDto
>;
