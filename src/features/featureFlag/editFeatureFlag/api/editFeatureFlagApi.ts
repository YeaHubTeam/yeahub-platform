import { ROUTES, i18n, Translation, ApiTags, baseApi, ExtraArgument } from '@/shared/config';
import { route, handleApiError } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { editFeatureFlagApiUrls } from '../model/constants/editFeatureFlagConstants';
import {
	EditFeatureFlagBodyRequest,
	EditFeatureFlagResponse,
} from '../model/types/featureFlagEditTypes';
import { getEditFeatureFlagErrorMessage } from '../model/utils/getEditFeatureFlagErrorMessage';

const editFeatureFlagApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		editFeatureFlag: build.mutation<EditFeatureFlagResponse, EditFeatureFlagBodyRequest>({
			query: ({ id, body }) => ({
				url: route(editFeatureFlagApiUrls.editFeatureFlag, id),
				method: 'PATCH',
				body,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(ROUTES.admin.featureFlags.page);
					toast.success(i18n.t(Translation.TOAST_FEATURE_FLAG_EDIT_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(handleApiError(error, getEditFeatureFlagErrorMessage)));
				}
			},
			invalidatesTags: [ApiTags.FEATURE_FLAGS, ApiTags.FEATURE_FLAG_DETAIL],
		}),
	}),
});

export const { useEditFeatureFlagMutation } = editFeatureFlagApi;
