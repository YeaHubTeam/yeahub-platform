import { i18n, Translation } from '@/shared/config';

export type DeleteTestQuestionError =
	'auth.auth.unauthorized' | 'auth.user.verified' | 'auth.roles.admin_or_author_required';

export const getDeleteTestQuestionApiErrorMessage = (
	error: ApiErrorData<DeleteTestQuestionError>,
) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_UNAUTHORIZED);
		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_USER_VERIFIED);
		case 'auth.roles.admin_or_author_required':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_ROLES_ADMIN_OR_AUTHOR_REQUIRED);
		default:
			return i18n.t(Translation.TOAST_TEST_QUESTION_DELETE_FAILED);
	}
};
