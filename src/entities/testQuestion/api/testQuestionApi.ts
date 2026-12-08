import { ApiTags, baseApi } from '@/shared/config';

import { testQuestionApiUrls } from '../model/constants/testQuestionConstants';
import type {
	GetTestQuestionKeywordsParamsRequest,
	GetTestQuestionKeywordsResponse,
	GetTestQuestionsListParamsRequest,
	GetTestQuestionsListResponse,
} from '../model/types/testQuestion';

const testQuestionApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getTestQuestionsList: build.query<
			GetTestQuestionsListResponse,
			GetTestQuestionsListParamsRequest
		>({
			query: (params) => ({
				url: testQuestionApiUrls.getTestQuestionsList,
				params,
			}),
			providesTags: [ApiTags.TEST_QUESTIONS],
		}),
		getTestQuestionFilterKeywords: build.query<
			GetTestQuestionKeywordsResponse,
			GetTestQuestionKeywordsParamsRequest
		>({
			query: (params) => ({
				url: testQuestionApiUrls.getTestQuestionFilterKeywords,
				params: {
					page: 1,
					limit: 100,
					...params,
				},
			}),
			providesTags: [ApiTags.TEST_QUESTIONS],
		}),
	}),
});

export const { useGetTestQuestionsListQuery, useGetTestQuestionFilterKeywordsQuery } =
	testQuestionApi;
