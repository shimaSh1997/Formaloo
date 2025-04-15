import * as Yup from 'yup';

export const updateCommentSchema = Yup.object().shape({
	content: Yup.string()
		.required('Text is required')
		.max(500, 'test must be at most 500 characters'),
	
});
