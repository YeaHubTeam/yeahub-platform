import { i18n, Translation } from '@/shared/config';

import { CreateReflinkError } from '../types/referralCreateTypes';

export const getCreateReferralApiErrorMessage = (error: ApiErrorData<CreateReflinkError>) => {
	switch (error?.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_REFERRAL_CREATE_AUTH_UNAUTHORIZED);
		case 'auth.user.verifie':
			return i18n.t(Translation.TOAST_REFERRAL_CREATE_AUTH_USER_VERIFIE);
		case 'referral.user.not_owner':
			return i18n.t(Translation.TOAST_REFERRAL_CREATE_USER_NOT_OWNER);
		default:
			return i18n.t(Translation.TOAST_REFERRAL_CREATE_FAILED);
	}
};
