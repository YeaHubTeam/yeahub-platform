import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { FeatureFlags, i18Namespace, ROUTES } from '@/shared/config';
import { route, SelectedAdminEntities, useAppDispatch, useAppSelector } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { useGetFeatureFlagsListQuery } from '@/entities/featureFlag';

import { FlagsFilters, useFlagsFilters } from '@/features/featureFlag/filterFlags';

import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';
import { SearchSection } from '@/widgets/SearchSection';

import { getSelectedFlags } from '../../model/selectors/featureFlagsTablePageSelectors';
import { featureFlagsTablePageActions } from '../../model/slices/featureFlagsTablePageSlice';
import { FeatureFlagsTable } from '../FeatureFlagsTable/FeatureFlagsTable';

import styles from './FeatureFlagsTablePage.module.css';

const FeatureFlagsTablePage = () => {
	const navigate = useNavigate();

	const { t } = useTranslation(i18Namespace.featureFlag);

	const dispatch = useAppDispatch();

	const selectedFlags = useAppSelector(getSelectedFlags);

	const {
		filters,
		hasFilters,
		onResetFilters,
		onChangePage,
		onChangeSearch,
		onChangeRoleIds,
		onChangeClientType,
		onChangeEnabled,
	} = useFlagsFilters({ page: 1 });

	const {
		data: allFeatureFlags,
		isLoading: isLoadingAllFeatureFlags,
		isError: isErrorAllFeatureFlags,
		refetch: refetchAllFeatureFlags,
	} = useGetFeatureFlagsListQuery({
		page: filters.page,
		search: filters.search,
		roleIds: filters.roleIds,
		clientType: filters.clientType,
		enabled: filters.enabled,
	});

	const onSelectFlags = (ids: SelectedAdminEntities<string>) => {
		dispatch(featureFlagsTablePageActions.setSelectedFlags(ids));
	};
	const resetAll = () => {
		dispatch(featureFlagsTablePageActions.resetFilters());
		onResetFilters();
	};
	const addFeatureFlag = () => {
		navigate(route(ROUTES.admin['feature-flags'].create.route));
	};

	const featureFlags = allFeatureFlags?.data || [];

	const stubs: PageWrapperStubs = {
		empty: {
			title: t(FeatureFlags.STUB_EMPTY_FLAGS_ADMIN_TITLE),
			subtitle: t(FeatureFlags.STUB_EMPTY_FLAGS_ADMIN_SUBTITLE),
			buttonText: t(FeatureFlags.STUB_EMPTY_FLAGS_ADMIN_SUBMIT),
			onClick: addFeatureFlag,
		},
		error: {
			onClick: refetchAllFeatureFlags,
		},
		'filter-empty': {
			onClick: resetAll,
		},
	};

	return (
		<PageWrapper
			stubs={stubs}
			roles={['admin']}
			content={
				<FeatureFlagsTable
					featureFlags={featureFlags}
					selectedFlags={selectedFlags}
					onSelectFlags={onSelectFlags}
				/>
			}
			hasData={featureFlags.length > 0}
			isLoading={isLoadingAllFeatureFlags}
			hasError={isErrorAllFeatureFlags}
			hasFilters={hasFilters}
			paginationOptions={{
				page: filters.page ?? 1,
				onChangePage,
				limit: allFeatureFlags?.limit ?? 0,
				total: allFeatureFlags?.total ?? 0,
			}}
		>
			{({ content, pagination }) => (
				<Flex componentType="main" direction="column" gap="24">
					<SearchSection
						showResetFilterButton={hasFilters}
						onResetFilters={resetAll}
						onSearch={onChangeSearch}
						searchValue={filters.search}
						hasFilters={hasFilters}
						renderFilter={() => (
							<FlagsFilters
								filters={filters}
								onChangeSearch={onChangeSearch}
								onChangeRoleIds={onChangeRoleIds}
								onChangeClientType={onChangeClientType}
								onChangeEnabled={onChangeEnabled}
							/>
						)}
						to="create"
					/>
					<Card className={styles.content}>
						<>
							{content}
							{pagination}
						</>
					</Card>
				</Flex>
			)}
		</PageWrapper>
	);
};

export default FeatureFlagsTablePage;
