import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { SelectedAdminEntities } from '@/shared/libs';

import type { FeatureFlagsTablePageState } from '../types/featureFlagsTablePageTypes';

export const initialState: FeatureFlagsTablePageState = {
	page: 1,
	selectedFlags: [],
	search: '',
};

const featureFlagsTablePageSlice = createSlice({
	name: 'featureFlagsPage',
	initialState,
	reducers: {
		setSelectedFlags: (state, action: PayloadAction<SelectedAdminEntities<string>>) => {
			state.selectedFlags = action.payload;
		},
		resetFilters: () => initialState,
	},
});

export const { reducer: featureFlagsTablePageReducer, actions: featureFlagsTablePageActions } =
	featureFlagsTablePageSlice;
