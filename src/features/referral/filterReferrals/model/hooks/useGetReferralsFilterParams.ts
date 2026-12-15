import { RefFilterParams } from '../types/filters';

export const useGetReferralsFilterParams = (initialParams: RefFilterParams) => {
	const params = new URLSearchParams(location.search);
	const parsedParams = Object.fromEntries(params.entries());

	const currentParams: RefFilterParams = {
		page: parsedParams.page ? Number(parsedParams.page) : initialParams.page,
		search: parsedParams.search || initialParams.search,
		ownerId: parsedParams.ownerId || initialParams.ownerId,
		isMy: parsedParams.isMy === 'true' ? true : initialParams.isMy,
		sortBy: parsedParams.sortBy
			? (parsedParams.sortBy as RefFilterParams['sortBy'])
			: initialParams.sortBy,
		sortOrder: parsedParams.sortOrder
			? (parsedParams.sortOrder as RefFilterParams['sortOrder'])
			: initialParams.sortOrder,
	};

	return currentParams;
};
