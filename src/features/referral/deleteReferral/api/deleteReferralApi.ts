import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getDeleteReferralApiErrorMessage } from '../lib/utils/getDeleteReferralApiErrorMessage';
import { deleteReferralApiUrls } from '../model/constants/deleteReferralConstants';

const deleteReferralApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteReferral: build.mutation<void, string>({
			query: (refId) => ({
				url: route(deleteReferralApiUrls.deleteRefLink, refId),
				method: 'DELETE',
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					toast.success(i18n.t(Translation.TOAST_REFERRALS_DELETE_SINGLE_SUCCESS));
					typedExtra.navigate(ROUTES.admin.referrals.page);
				} catch (error) {
					toast.error(handleApiError(error, getDeleteReferralApiErrorMessage));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.REFERRAL_LINKS, ApiTags.REFERRAL_DETAIL],
		}),
	}),
});

export const { useDeleteReferralMutation } = deleteReferralApi;
