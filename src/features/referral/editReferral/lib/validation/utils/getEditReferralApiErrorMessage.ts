import { i18n, Translation } from '@/shared/config';

import { EditRefLinkError } from '../../../model/types/referralEditPageTypes';

export const getEditReferralApiErrorMessage = (error: ApiErrorData<EditRefLinkError>) => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return i18n.t(Translation.TOAST_REFERRALS_EDIT_AUTH_UNAUTHORIZED);
		case 'auth.user.verified':
			return i18n.t(Translation.TOAST_REFERRALS_EDIT_AUTH_USER_VERIFIED);
		case 'referral.user.not_owner':
			return i18n.t(Translation.TOAST_REFERRALS_EDIT_REFERRAL_USER_NOT_OWNER);
		case 'referral.link.not_find':
			return i18n.t(Translation.TOAST_REFERRALS_EDIT_REFERRAL_LINK_NOT_FIND);
		case 'referral.link.already_exists':
			return i18n.t(Translation.TOAST_REFERRALS_EDIT_REFERRAL_LINK_ALREADY_EXISTS);
	}
};
