import * as yup from "yup";

export const CreateRefrenceConnectorDto = yup.object({
  exclusive: yup.array().of(yup.string().required()).required(),
  url: yup.string().required(), //untill axios has been connected => TODO now just work with mockData
  target: yup.string().required(),
  targetId: yup.string().required(),
  surveyId: yup.string().uuid().required()
});

export type CreateRefrenceConnectorType = yup.InferType<
  typeof CreateRefrenceConnectorDto
>;
