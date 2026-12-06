import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getDeleteTopicErrorMessage } from '../libs/utils/getDeleteTopicErrorMessage';
import { deleteTopicApiUrls } from '../model/constants/deleteTopicConstants';

const deleteTopicApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteTopic: build.mutation<void, number>({
			query: (topicId) => ({
				url: route(deleteTopicApiUrls.deleteTopic, topicId),
				method: 'DELETE',
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					toast.success(i18n.t(Translation.TOAST_TOPIC_DELETE_SUCCESS));
					typedExtra.navigate(ROUTES.admin.topics.page);
				} catch (error) {
					toast.error(handleApiError(error, getDeleteTopicErrorMessage));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.TOPICS],
		}),
	}),
});

export const { useDeleteTopicMutation } = deleteTopicApi;
