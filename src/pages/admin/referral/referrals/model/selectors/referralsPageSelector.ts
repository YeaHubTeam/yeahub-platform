import { State } from '@/shared/config';

export const getSelectedRefs = (state: State) => {
	return state.referralsPage.selectedRefs || [];
};
