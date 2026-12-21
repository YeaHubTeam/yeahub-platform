import { baseApi } from '@/shared/config';
import { route } from '@/shared/libs';

import { deleteReferralsApiUrls } from '../model/constants/deleteReferralsConstants';

export const deleteReferralsApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		deleteReferralsOfMultiply: build.mutation<void, string>({
			query: (refId) => ({
				url: route(deleteReferralsApiUrls.deleteRefLink, refId),
				method: 'DELETE',
			}),
		}),
	}),
});
