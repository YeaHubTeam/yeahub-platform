import { Translation, i18n } from '@/shared/config';

import { EditFeatureFlagError } from '../types/featureFlagEditTypes';

export const getEditFeatureFlagErrorMessage = (error: ApiErrorData<EditFeatureFlagError>) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_UNAUTHORIZED);
		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_FORBIDDEN);
		case 'feature-flag.feature-flag.not_found':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_EDIT_NOT_FOUND);
		case 'feature-flag.feature-flag.already_exists':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_ALREADY_EXISTS);
		default:
			return i18n.t(Translation.TOAST_FEATURE_FLAG_EDIT_ERROR);
	}
};
