import * as Yup from "yup";

export const userIdValidate = Yup.object().shape({
  "x-user-id": Yup.string().required().uuid(),
});