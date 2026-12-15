import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { SelectedAdminEntities } from '@/shared/libs';

interface ReferralsPageState {
	selectedRefs: SelectedAdminEntities<string>;
}

const initialState: ReferralsPageState = {
	selectedRefs: [],
};

export const referralsPageSlice = createSlice({
	name: 'referralsPage',
	initialState,
	reducers: {
		setSelectedRefs: (state, action: PayloadAction<SelectedAdminEntities<string>>) => {
			state.selectedRefs = action.payload;
		},
	},
});

export const { reducer: referralsPageReducer, actions: referralsPageAction } = referralsPageSlice;
