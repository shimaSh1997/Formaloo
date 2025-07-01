import * as yup from "yup";

// Main validation schema
export const CreateRefrenceConnectorSchema = yup.object({
  title: yup.string().required(),
 
});

export type CreateRefrenceConnectorDto = yup.InferType<typeof CreateRefrenceConnectorSchema>;
