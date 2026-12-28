import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getCreateTestQuestionApiErrorMessage } from '../lib/utils/getCreateTestQuestionApiErrorMessage';
import { createTestQuestionApiUrls } from '../model/constants/createTestQuestionConstants';
import {
	CreateTestQuestionBodyRequest,
	CreateTestQuestionResponse,
} from '../model/types/testQuestionCreateTypes';

export const createTestQuestionApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		createTestQuestion: build.mutation<CreateTestQuestionResponse, CreateTestQuestionBodyRequest>({
			query: (testQuestion) => ({
				url: createTestQuestionApiUrls.createTestQuestion,
				method: 'POST',
				body: testQuestion,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					const result = await queryFulfilled;
					const typedExtra = extra as ExtraArgument;

					typedExtra.navigate(route(ROUTES.admin.testQuestions.details.page, result.data.id));
					toast.success(i18n.t(Translation.TOAST_TEST_QUESTION_CREATE_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getCreateTestQuestionApiErrorMessage)));
				}
			},
			invalidatesTags: [ApiTags.TEST_QUESTIONS],
		}),
	}),
});

export const { useCreateTestQuestionMutation } = createTestQuestionApi;
