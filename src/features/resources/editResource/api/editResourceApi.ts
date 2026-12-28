import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getDeleteResourceApiErrorMessage } from '@/entities/resource';

import { editResourceApiUrls } from '../model/constants/editResourceConstants';
import { EditResourceBodyRequest, EditResourceResponse } from '../model/types/resourceEditTypes';

const editResourceApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		editResource: build.mutation<EditResourceResponse, EditResourceBodyRequest>({
			query: (resource) => ({
				url: route(editResourceApiUrls.editResource, resource.id),
				method: 'PUT',
				body: resource,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(ROUTES.admin.resources.details.page);
					toast.success(i18n.t(Translation.TOAST_RESOURCES_EDIT_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(Translation.TOAST_RESOURCES_EDIT_FAILED));
					toast.error(handleApiError(error, getDeleteResourceApiErrorMessage));
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.RESOURCES],
		}),
	}),
});

export const { useEditResourceMutation } = editResourceApi;
