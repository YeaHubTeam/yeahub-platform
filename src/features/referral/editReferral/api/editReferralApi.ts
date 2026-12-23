import toast from 'react-hot-toast';

import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';

import { getEditReferralApiErrorMessage } from '../lib/validation/utils/getEditReferralApiErrorMessage';
import { editreferralApiUrls } from '../model/constants/editReferralApiUrls';
import { EditRefLinkBodyRequest, EditRefLinkResponse } from '../model/types/referralEditPageTypes';

export const editReferralApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		editReferralLinks: build.mutation<EditRefLinkResponse, EditRefLinkBodyRequest>({
			query: (refLink) => ({
				url: route(editreferralApiUrls.editReferralLink, refLink.id),
				method: 'PUT',
				body: refLink,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					const result = await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(route(ROUTES.admin.referrals.details.page, result.data.id));
					toast.success(i18n.t(Translation.TOAST_REFERRALS_EDIT_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(Translation.TOAST_REFERRALS_EDIT_FAILED));
					toast.error(i18n.t(handleApiError(error, getEditReferralApiErrorMessage)));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.REFERRAL_LINKS, ApiTags.REFERRAL_DETAIL],
		}),
	}),
});

export const { useEditReferralLinksMutation } = editReferralApi;
