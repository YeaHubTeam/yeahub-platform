import { ApiTags, baseApi, i18n, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { deleteFeatureFlagApiUrls } from '../model/constants/deleteFeatureFlagConstants';
import { getDeleteFeatureFlagErrorMessage } from '../model/utils/getDeleteFeatureFlagErrorMessage';

const deleteFeatureFlagApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteFeatureFlag: build.mutation<void, string>({
			query: (featureFlagId) => ({
				url: route(deleteFeatureFlagApiUrls.deleteFeatureFlag, featureFlagId),
				method: 'DELETE',
			}),
			async onQueryStarted(_, { queryFulfilled }) {
				try {
					await queryFulfilled;
					toast.success(i18n.t(Translation.TOAST_FEATURE_FLAG_DELETE_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getDeleteFeatureFlagErrorMessage)));
				}
			},
			invalidatesTags: [ApiTags.FEATURE_FLAGS],
		}),
	}),
});

export const { useDeleteFeatureFlagMutation } = deleteFeatureFlagApi;
