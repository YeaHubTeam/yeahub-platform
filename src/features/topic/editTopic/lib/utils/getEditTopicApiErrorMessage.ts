import { Translation } from '@/shared/config';

import { EditTopicError } from '../../model/types/topicEditTypes';

export const getEditTopicApiErrorMessage = (error: ApiErrorData<EditTopicError>): Translation => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return Translation.TOAST_TOPIC_EDIT_AUTH_UNAUTHORIZED;
		case 'auth.user.verified':
			return Translation.TOAST_TOPIC_EDIT_AUTH_USER_VERIFIED;
		case 'auth.roles.admin_or_author_required':
			return Translation.TOAST_TOPIC_CREATE_AUTH_ROLES_ADMIN_OR_AUTHOR_REQUIRED;
		case 'auth.roles.author_can_change_only_own':
			return Translation.TOAST_TOPIC_EDIT_AUTH_ROLES_AUTHOR_CAN_CHANGE_ONLY_OWN;
		case 'topic.topic.not_found':
			return Translation.TOAST_TOPIC_EDIT_NOT_FOUND;
		case 'topic.topic.title.conflict':
			return Translation.TOAST_TOPIC_EDIT_TITLE_CONFLICT;
		default:
			return Translation.TOAST_TOPIC_EDIT_FAILED;
	}
};
