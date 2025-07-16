import * as Yup from "yup";

export const userIdValidate = Yup.object().shape({
  "userId": Yup.string().required().uuid(),
});