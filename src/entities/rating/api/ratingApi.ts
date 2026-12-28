import { baseApi } from '@/shared/config';

import { ratingApiUrls } from '../model/constants/ratingConstants';
import {
	GetRatingsStatsParamsRequest,
	GetRatingsStatsResponse,
	GetRatingsParamsRequest,
	GetRatingsResponse,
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
	}),
});

export const { useGetRatingsStatsQuery, useGetRatingsQuery } = ratingApi;
