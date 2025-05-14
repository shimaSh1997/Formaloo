import * as Yup from "yup";

export const surveyIdParamsValidate = Yup.object().shape({
  surveyId: Yup.string().required().uuid(),
});