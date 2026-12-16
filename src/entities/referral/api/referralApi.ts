import { ApiTags, baseApi } from '@/shared/config';

import { referralApiUrls } from '../model/constants/referralConstants';
import { GetRefLinksParamsRequest, GetRefLinksResponse } from '../model/types/referral';

const referralApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getReferralLinks: build.query<GetRefLinksResponse, GetRefLinksParamsRequest>({
			query: (params) => ({
				url: referralApiUrls.getReferralLinks,
				params,
			}),
			providesTags: [ApiTags.REFERRAL_LINKS],
		}),
	}),
});

export const { useGetReferralLinksQuery } = referralApi;
