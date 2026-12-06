import { i18n, Translation } from '@/shared/config';

import { DeleteTopicError } from '../../model/types/DeleteTopicErrorTypes';

export const getDeleteTopicErrorMessage = (error: ApiErrorData<DeleteTopicError>) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_AUTH_UNAUTHORIZED);

		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_AUTH_USER_VERIFIED);

		case 'auth.roles.author_can_change_only_own':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_AUTH_ROLES_AUTHOR_CAN_CHANGE_ONLY_OWN);

		case 'topic.topic.not_found':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_NOT_FOUND);

		case 'topic.question.constraint.foreign_key_violation':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_QUESTION_CONSTRAINT_FOREIGN_KEY_VIOLATION);

		case 'topic.topic.constraint.foreign_key_violation':
			return i18n.t(Translation.TOAST_TOPIC_DELETE_TOPIC_CONSTRAINT_FOREIGN_KEY_VIOLATION);

		default:
			return i18n.t(Translation.TOAST_TOPIC_DELETE_FAILED);
	}
};
