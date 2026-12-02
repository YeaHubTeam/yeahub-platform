import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { TestQuestion } from '@/entities/testQuestion';

import { getDeleteTestQuestionApiErrorMessage } from '../lib/utils/getDeleteTestQuestionApiErrorMessage';
import { deleteTestQuestionApiUrls } from '../model/constants/deleteTestQuestionConstants';

const deleteTestQuestionApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteTestQuestion: build.mutation<void, TestQuestion['id']>({
			query: (testQuestionId) => ({
				url: route(deleteTestQuestionApiUrls.deleteTestQuestion, testQuestionId),
				method: 'DELETE',
			}),
			invalidatesTags: [ApiTags.TEST_QUESTIONS],
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;

					toast.success(i18n.t(Translation.TOAST_TEST_QUESTION_DELETE_SUCCESS));
					typedExtra.navigate(ROUTES.admin.testQuestions.page);
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getDeleteTestQuestionApiErrorMessage)));
				}
			},
		}),
	}),
});

export const { useDeleteTestQuestionMutation } = deleteTestQuestionApi;
