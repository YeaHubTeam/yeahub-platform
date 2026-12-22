import { ApiTags, baseApi } from '@/shared/config';
import { route } from '@/shared/libs';

import { referralApiUrls } from '../model/constants/referralConstants';
import {
	GetRefLinkByIdResponse,
	GetRefLinkIdParamsRequest,
	GetRefLinksParamsRequest,
	GetRefLinksResponse,
} from '../model/types/referral';

const referralApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getReferralLinks: build.query<GetRefLinksResponse, GetRefLinksParamsRequest>({
			query: (params) => ({
				url: referralApiUrls.getReferralLinks,
				params,
			}),
			providesTags: [ApiTags.REFERRAL_LINKS],
		}),
		getRefferalLinkById: build.query<GetRefLinkByIdResponse, GetRefLinkIdParamsRequest>({
			query: ({ id }) => ({
				url: route(referralApiUrls.getReferralLinkById, id),
			}),
			providesTags: [ApiTags.REFERRAL_DETAIL],
		}),
	}),
});

export const { useGetReferralLinksQuery, useGetRefferalLinkByIdQuery } = referralApi;
