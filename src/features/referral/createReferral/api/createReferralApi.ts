import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { createReferralApiUrls } from '../model/constants/createReferralApiUrls';
import {
	CreateRefLinkBodyRequest,
	CreateRefLinkResponse,
} from '../model/types/referralCreateTypes';
import { getCreateReferralApiErrorMessage } from '../model/utils/getCreateReferralApiErrorMessage';

export const createReferralApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		createReferralLinks: build.mutation<CreateRefLinkResponse, CreateRefLinkBodyRequest>({
			query: (referral) => ({
				url: route(createReferralApiUrls.createReferralLink),
				method: 'POST',
				body: referral,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					const result = await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(route(ROUTES.admin.referrals.details.page, result.data.id));
					toast.success(i18n.t(Translation.TOAST_REFERRAL_CREATE_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getCreateReferralApiErrorMessage)));
					//eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.REFERRAL_LINKS],
		}),
	}),
});

export const { useCreateReferralLinksMutation } = createReferralApi;
