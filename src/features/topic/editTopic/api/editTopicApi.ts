import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getEditTopicApiErrorMessage } from '../lib/utils/getEditTopicApiErrorMessage';
import { editTopicApiUrls } from '../model/constants/editTopicConstants';
import { EditTopicRequest, EditTopicResponse } from '../model/types/topicEditTypes';

const editTopicApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		editTopic: build.mutation<EditTopicResponse, EditTopicRequest>({
			query: ({ topicId, body }) => ({
				url: route(editTopicApiUrls.editTopic, topicId),
				method: 'PATCH',
				body,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(ROUTES.admin.topics.page);
					toast.success(i18n.t(Translation.TOAST_TOPIC_EDIT_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getEditTopicApiErrorMessage)));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.TOPICS],
		}),
	}),
});

export const { useEditTopicMutation } = editTopicApi;
