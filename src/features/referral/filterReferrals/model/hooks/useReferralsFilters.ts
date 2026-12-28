import { useQueryFilterParams } from '@/shared/libs';

import { RefFilterParams } from '../types/filters';

import { useGetReferralsFilterParams } from './useGetReferralsFilterParams';

export const useReferralsFilters = (initialParams: RefFilterParams) => {
	const currentParams = useGetReferralsFilterParams(initialParams);
	const { filters, onFilterChange, onResetFilters } = useQueryFilterParams<RefFilterParams>(
		initialParams,
		currentParams,
	);

	const hasFilters =
		(filters.page || 1) > 1 ||
		Boolean(filters.search) ||
		Boolean(filters.ownerId) ||
		Boolean(filters.isMy) ||
		Boolean(filters.sortBy) ||
		Boolean(filters.sortOrder);

	const onChangePage = (page: RefFilterParams['page']) => onFilterChange({ page });

	const onChangeSearch = (search: RefFilterParams['search']) => onFilterChange({ search, page: 1 });

	const onChangeOwnerId = (ownerId: RefFilterParams['ownerId']) =>
		onFilterChange({ ownerId, page: 1 });

	const onChangeIsMy = (isMy: RefFilterParams['isMy']) => onFilterChange({ isMy, page: 1 });

	const onChangeSortBy = (sortBy: RefFilterParams['sortBy']) => onFilterChange({ sortBy, page: 1 });

	const onChangeSortOrder = (sortOrder: RefFilterParams['sortOrder']) =>
		onFilterChange({ sortOrder, page: 1 });

	return {
		filters,
		hasFilters,
		onResetFilters,
		onChangePage,
		onChangeSearch,
		onChangeOwnerId,
		onChangeIsMy,
		onChangeSortBy,
		onChangeSortOrder,
	};
};
