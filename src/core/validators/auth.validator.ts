import * as yup from 'yup';

export const headerSchema = yup.object().shape({
	user: yup.string().required(),
});
