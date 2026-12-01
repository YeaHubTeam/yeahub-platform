import { createAsyncThunk } from '@reduxjs/toolkit';

import { ApiTags, baseApi, i18n, Translation } from '@/shared/config';
import type { SelectedAdminEntities } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { deleteFeatureFlagsApi } from '../../api/deleteFeatureFlagsApi';

export const deleteMultipleFeatureFlagsThunk = createAsyncThunk<
	void,
	SelectedAdminEntities<string>
>('featureFlags/deleteMultiple', async (flags, { rejectWithValue, dispatch }) => {
	try {
		const responses = await Promise.all(
			flags.map((flag) =>
				dispatch(deleteFeatureFlagsApi.endpoints.deleteFeatureFlagOfMultiply.initiate(flag.id)),
			),
		);

		dispatch(baseApi.util.invalidateTags([ApiTags.FEATURE_FLAGS]));

		const failedCount = responses.filter((response) => 'error' in response).length;
		const successCount = responses.length - failedCount;

		if (successCount > 0) {
			toast.success(i18n.t(Translation.TOAST_FEATURE_FLAG_DELETE_SUCCESS));
		}

		if (failedCount > 0) {
			toast.error(i18n.t(Translation.TOAST_FEATURE_FLAG_DELETE_ERROR));
		}
	} catch (error) {
		return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
	}
});
