import * as Yup from 'yup';

export const paginationParamsValidation = Yup.object().shape({
	limit: Yup.string().optional(),
	page: Yup.string().optional(),
});
