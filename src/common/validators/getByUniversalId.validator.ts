import * as Yup from "yup";

export const universalIdInParamsValidate = Yup.object().shape({
  universalId: Yup.string().required().uuid(),
});

export const idInParamsValidate = Yup.object().shape({
  id: Yup.number().integer().required(),
});
