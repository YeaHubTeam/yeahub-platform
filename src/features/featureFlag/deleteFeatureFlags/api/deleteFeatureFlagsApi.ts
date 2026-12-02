import { baseApi } from '@/shared/config';
import { route } from '@/shared/libs';

import { deleteFeatureFlagsApiUrls } from '../model/constants/deleteFeatureFlagsConstants';

export const deleteFeatureFlagsApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteFeatureFlagOfMultiply: build.mutation<void, string>({
			query: (featureFlagId) => ({
				url: route(deleteFeatureFlagsApiUrls.deleteFeatureFlag, featureFlagId),
				method: 'DELETE',
			}),
		}),
	}),
});
