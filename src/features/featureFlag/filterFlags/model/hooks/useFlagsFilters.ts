import { useQueryFilterParams } from '@/shared/libs';

import type { FlagsFilterParams } from '@/entities/featureFlag';

import { useGetFlagsFilterParams } from './useGetFlagsFilterParams';

export const useFlagsFilters = (initialParams: FlagsFilterParams) => {
	const currentParams = useGetFlagsFilterParams(initialParams);

	const { filters, onFilterChange, onResetFilters } = useQueryFilterParams<FlagsFilterParams>(
		initialParams,
		currentParams,
	);

	const hasFilters =
		(filters.page || 1) > 1 ||
		Boolean(filters.search) ||
		Boolean(filters.clientType) ||
		Boolean(filters.enabled) ||
		(filters.roleIds || []).length > 0;

	const onChangePage = (page: FlagsFilterParams['page']) => {
		onFilterChange({ page });
	};

	const onChangeSearch = (search: FlagsFilterParams['search']) => {
		const normalized = search?.trim();
		onFilterChange({ search: normalized?.length ? normalized : undefined });
	};

	const onChangeRoleIds = (roleIds: FlagsFilterParams['roleIds']) => {
		onFilterChange({ roleIds });
	};

	const onChangeClientType = (clientType: FlagsFilterParams['clientType']) => {
		onFilterChange({ clientType });
	};

	const onChangeEnabled = (enabled: FlagsFilterParams['enabled']) => {
		onFilterChange({ enabled });
	};

	return {
		filters,
		hasFilters,
		onChangePage,
		onChangeSearch,
		onChangeRoleIds,
		onChangeClientType,
		onChangeEnabled,
		onResetFilters,
	};
};
