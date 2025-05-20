import * as Yup from "yup";

export const idInParamsValidate = Yup.object().shape({
  id: Yup.number().integer().required(),
});
