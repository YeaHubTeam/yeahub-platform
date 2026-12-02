import { i18n, Translation } from '@/shared/config';

import type { DeleteFeatureFlagError } from '../types/deleteFeatureFlagTypes';

export const getDeleteFeatureFlagErrorMessage = (error: ApiErrorData<DeleteFeatureFlagError>) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_UNAUTHORIZED);

		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_FORBIDDEN);

		case 'feature-flag.feature-flag.not_found':
			return i18n.t(Translation.TOAST_FEATURE_FLAG_DELETE_NOT_FOUND);

		default:
			return i18n.t(Translation.TOAST_FEATURE_FLAG_DELETE_ERROR);
	}
};
