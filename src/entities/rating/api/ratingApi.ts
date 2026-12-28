import { baseApi } from '@/shared/config';
import { route } from '@/shared/libs';

import { ratingApiUrls } from '../model/constants/ratingConstants';
import {
	GetRatingsStatsParamsRequest,
	GetRatingsStatsResponse,
	GetRatingsParamsRequest,
	GetRatingsResponse,
	GetPositionProfileResponse,
} from '../model/types/rating';

const ratingApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getRatingsStats: build.query<GetRatingsStatsResponse, GetRatingsStatsParamsRequest>({
			query: (params) => ({
				url: ratingApiUrls.getRatingsStats,
				params,
			}),
		}),

		getRatings: build.query<GetRatingsResponse, GetRatingsParamsRequest>({
			query: (params) => ({
				url: ratingApiUrls.getRatings,
				params,
			}),
		}),
		getProfilePosition: build.query<GetPositionProfileResponse, string>({
			query: (profileId) => ({
				url: route(ratingApiUrls.getProfilePosition, profileId),
			}),
		}),
	}),
});

export const { useGetRatingsStatsQuery, useGetRatingsQuery, useGetProfilePositionQuery } =
	ratingApi;
