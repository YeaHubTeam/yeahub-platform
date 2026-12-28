import { i18n, Translation } from '@/shared/config';

import { CreateTestQuestionError } from '../../model/types/testQuestionCreateTypes';

export const getCreateTestQuestionApiErrorMessage = (
	error: ApiErrorData<CreateTestQuestionError>,
) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_UNAUTHORIZED);
		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_USER_VERIFIED);
		case 'auth.roles.admin_or_author_required':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_AUTH_ROLES_ADMIN_OR_AUTHOR_REQUIRED);
		case 'test_question.test_question.invalid_reference':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_INVALID_REFERENCE);
		case 'test_question.specialization.not_found':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_SPECIALIZATION_NOT_FOUND);
		case 'test_question.skill.not_found':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_SKILL_NOT_FOUND);
		case 'test_question.test_question.title.conflict':
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_TITLE_CONFLICT);
		default:
			return i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_FAILED);
	}
};
