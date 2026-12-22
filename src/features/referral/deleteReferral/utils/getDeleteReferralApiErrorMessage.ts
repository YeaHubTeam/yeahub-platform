import { i18n, Translation } from '@/shared/config';

import { DeleteReferralError } from '../../../deleteReferrals/model/types/DeleteReferralErrorTypes';

export const getDeleteReferralApiErrorMessage = (error: ApiErrorData<DeleteReferralError>) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_AUTH_UNAUTHORIZED);
		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_AUTH_USER_VERIFIED);
		case 'auth.roles.admin':
			return i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_AUTH_ROLES_ADMIN);
		case 'referral.link.not_find':
			return i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_NOT_FOUND);
		default:
			return i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_FAILED);
	}
};
