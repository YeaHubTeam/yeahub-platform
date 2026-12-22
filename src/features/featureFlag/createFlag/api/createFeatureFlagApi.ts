import { ApiTags, baseApi, ExtraArgument, i18n, ROUTES, Translation } from '@/shared/config';
import { route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { createFeatureFlagApiUrls } from '../model/constants/createFeatureFlagConstants';
import {
    CreateFeatureFlagBodyRequest,
    CreateFeatureFlagResponse,
} from '../model/types/flagCreateTypes';

export const createFeatureFlagApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		createFeatureFlag: build.mutation<CreateFeatureFlagResponse, CreateFeatureFlagBodyRequest>({
			query: (featureFlag) => ({
				url: route(createFeatureFlagApiUrls.createFeatureFlag),
				method: 'POST',
				body: featureFlag,
			}),
			async onQueryStarted(_, { queryFulfilled, extra }) {
				try {
					const result = await queryFulfilled;
					const typedExtra = extra as ExtraArgument;
					typedExtra.navigate(route(ROUTES.admin['feature-flags'].details.page, result.data.id));
					toast.success(i18n.t(Translation.TOAST_FEATURE_FLAGS_CREATE_SUCCESS));
				} catch (error) {
					toast.error(i18n.t(Translation.TOAST_FEATURE_FLAGS_CREATE_FAILED));
					// eslint-disable-next-line no-console
					console.error(error);
				}
			},
			invalidatesTags: [ApiTags.FEATURE_FLAGS],
		}),
	}),
});

export const { useCreateFeatureFlagMutation } = createFeatureFlagApi;
