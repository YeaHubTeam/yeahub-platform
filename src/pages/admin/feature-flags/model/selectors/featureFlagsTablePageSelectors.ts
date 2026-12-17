import type { State } from '@/shared/config';

export const getSelectedFlags = (state: State) => {
	return state.featureFlagsTablePage.selectedFlags || [];
};
