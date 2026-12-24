import { ApiTags, baseApi } from '@/shared/config';
import { route } from '@/shared/libs';

import { questionApiUrls } from '../model/constants/question';
import {
	GetLearnedQuestionsBySkillStatRequest,
	GetLearnedQuestionsBySkillStatResponse,
	GetPublicQuestionByIdParamsRequest,
	GetPublicQuestionByIdResponse,
	GetQuestionByIdParamsRequest,
	GetQuestionByIdResponse,
	GetQuestionKeywordsParamsRequest,
	GetQuestionKeywordsResponse,
	GetQuestionsBySpecializationCountResponse,
	GetQuestionsForLearnParamsRequest,
	GetQuestionsForLearnResponse,
	GetQuestionsListParamsRequest,
	GetQuestionsListResponse,
	ProgressByCategoriesData,
} from '../model/types/question';

const questionApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getQuestionsList: build.query<GetQuestionsListResponse, GetQuestionsListParamsRequest>({
			query: (params) => ({
				url: questionApiUrls.getQuestionsList,
				params: { page: 1, limit: 10, skillFilterMode: 'ANY', ...params },
			}),
			providesTags: [ApiTags.QUESTIONS],
		}),
		getQuestionById: build.query<GetQuestionByIdResponse, GetQuestionByIdParamsRequest>({
			query: ({ questionId, profileId }) => ({
				url: route(questionApiUrls.getQuestionById, questionId || ''),
				params: {
					profileId,
				},
			}),
			providesTags: [ApiTags.QUESTION_DETAIL],
		}),
		getQuestionsForLearn: build.query<
			GetQuestionsForLearnResponse,
			GetQuestionsForLearnParamsRequest
		>({
			query: (params) => ({
				url: route(questionApiUrls.getQuestionsForLearn, params.profileId),
				params,
			}),
			providesTags: [ApiTags.QUESTIONS_LEARN],
		}),
		getPublicQuestionsList: build.query<GetQuestionsListResponse, GetQuestionsListParamsRequest>({
			query: (params) => ({
				url: questionApiUrls.getPublicQuestionsList,
				params: { page: 1, limit: 10, skillFilterMode: 'ANY', ...params },
			}),
			providesTags: [ApiTags.QUESTIONS],
		}),
		getPublicQuestionById: build.query<
			GetPublicQuestionByIdResponse,
			GetPublicQuestionByIdParamsRequest
		>({
			query: ({ questionId }) => ({
				url: route(questionApiUrls.getPublicQuestionById, questionId || ''),
			}),
			providesTags: [ApiTags.PUBLIC_QUESTION_DETAIL],
		}),
		getQuestionsSpecializationByIdCount: build.query<
			GetQuestionsBySpecializationCountResponse,
			number
		>({
			query: (specializationId) =>
				route(questionApiUrls.getStatisticsQuestionsSpecializationById, specializationId),
			providesTags: [ApiTags.QUESTION_STATISTICS],
		}),
		getQuestionsFilterKeywords: build.query<
			GetQuestionKeywordsResponse,
			GetQuestionKeywordsParamsRequest
		>({
			query: (params) => ({
				url: questionApiUrls.getQuestionFilterKeywords,
				params: {
					page: 1,
					limit: 100,
					...params,
				},
			}),
			providesTags: [ApiTags.QUESTIONS],
		}),
		getLearnedQuestionsBySkillStat: build.query<
			ProgressByCategoriesData[],
			GetLearnedQuestionsBySkillStatRequest
		>({
			query: (params) => ({
				url: questionApiUrls.getLearnedQuestionsBySkillStatistics,
				params: {
					page: 1,
					limit: 6,
					...params,
				},
			}),
			providesTags: [ApiTags.QUESTION_STATISTICS],
			transformResponse: (
				response: GetLearnedQuestionsBySkillStatResponse,
			): ProgressByCategoriesData[] => {
				return response.data.map(({ skill: { title }, learnedPercentage }) => ({
					category: title,
					value: learnedPercentage,
				}));
			},
		}),
	}),
});

export const {
	useGetQuestionsListQuery,
	useGetQuestionByIdQuery,
	useGetQuestionsForLearnQuery,
	useGetPublicQuestionsListQuery,
	useGetPublicQuestionByIdQuery,
	useGetQuestionsSpecializationByIdCountQuery,
	useGetQuestionsFilterKeywordsQuery,
	useGetLearnedQuestionsBySkillStatQuery,
} = questionApi;
