import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getCreateResourceApiErrorMessage } from '@/features/resources/createResource/lib/utils/getCreateResourceApiErrorMessage';
import { createResourceApiUrls } from '@/features/resources/createResource/model/constants/createResourceConstants';
import {
	CreateResourceBodyRequest,
	CreateResourceResponse,
} from '@/features/resources/createResource/model/types/resourceCreateTypes';

export const createResourceApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		createResource: build.mutation<CreateResourceResponse, CreateResourceBodyRequest>({
			query: (resource) => ({
				url: createResourceApiUrls.createResource,
				method: 'POST',
				body: resource,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(ROUTES.admin.resources.page);
					toast.success(i18n.t(Translation.TOAST_RESOURCE_CREATE_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getCreateResourceApiErrorMessage)));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.RESOURCES],
		}),
	}),
});

export const { useCreateResourceMutation } = createResourceApi;
