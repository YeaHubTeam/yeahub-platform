import { ClientType, FlagsFilterParams } from '@/entities/featureFlag';

export const useGetFlagsFilterParams = (initialParams: FlagsFilterParams) => {
	const params = new URLSearchParams(location.search);
	const parsedParams = Object.fromEntries(params.entries());

	const currentParams: FlagsFilterParams = {
		page: parsedParams.page ? Number(parsedParams.page) : initialParams.page,
		search: parsedParams.search ? parsedParams.search : initialParams.search,
		roleIds: parsedParams.roleIds
			? parsedParams.roleIds.split(',').map(Number)
			: initialParams.roleIds,
		clientType: (parsedParams.clientType as ClientType) || initialParams.clientType,
		enabled:
			parsedParams.enabled !== undefined ? parsedParams.enabled === 'true' : initialParams.enabled,
	};

	return currentParams;
};
