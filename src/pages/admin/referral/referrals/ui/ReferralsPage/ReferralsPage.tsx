import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { i18Namespace, Referral, ROUTES } from '@/shared/config';
import { SelectedAdminEntities, useAppDispatch, useAppSelector } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { getUserId } from '@/entities/profile';
import { useGetReferralLinksQuery } from '@/entities/referral';

import { DeleteReferralsButton } from '@/features/referral/deleteReferrals';
import { ReferralsFilters, useReferralsFilters } from '@/features/referral/filterReferrals';

import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';
import { SearchSection } from '@/widgets/SearchSection';

import { getSelectedRefs } from '../../model/selectors/referralsPageSelector';
import { referralsPageAction } from '../../model/slices/referralsPageSlice';
import { ReferralsTable } from '../ReferralsTable/ReferralsTable';

import styles from './ReferralsPage.module.css';

const ReferralsPage = () => {
	const dispatch = useAppDispatch();

	const navigate = useNavigate();
	const selectedRefs = useAppSelector(getSelectedRefs);
	const userId = useAppSelector(getUserId);
	const { t } = useTranslation(i18Namespace.referral);

	const {
		filters,
		hasFilters,
		onResetFilters,
		onChangePage,
		onChangeSearch,
		onChangeOwnerId,
		onChangeIsMy,
		onChangeSortBy,
		onChangeSortOrder,
	} = useReferralsFilters({
		page: 1,
	});

	const {
		data: allReferrals,
		isLoading: isLoadingAllReferrals,
		isError: isErrorAllReferrals,
		refetch,
	} = useGetReferralLinksQuery({
		page: filters.page,
		search: filters.search,
		ownerId: filters.isMy ? userId : filters.ownerId,
		sortBy: filters.sortBy,
		sortOrder: filters.sortOrder,
	});

	const onSelectedRefs = (ids: SelectedAdminEntities<string>) => {
		dispatch(referralsPageAction.setSelectedRefs(ids));
	};

	const clearSelectedRefs = () => {
		dispatch(referralsPageAction.setSelectedRefs([]));
	};

	const referralLinks = allReferrals?.data ?? [];

	const content = (
		<ReferralsTable
			referrals={referralLinks}
			selectedRefs={selectedRefs}
			onSelectedRefs={onSelectedRefs}
		/>
	);

	const stubs: PageWrapperStubs = {
		empty: {
			title: t(Referral.STUB_EMPTY_TITLE),
			subtitle: t(Referral.STUB_EMPTY_SUBTITLE),
			buttonText: t(Referral.STUB_EMPTY_SUBMIT),
			onClick: () => navigate(ROUTES.admin.referrals.create.page),
		},
		'filter-empty': {
			title: t(Referral.STUB_FILTER_TITLE),
			subtitle: t(Referral.STUB_FILTER_SUBTITLE),
			buttonText: t(Referral.STUB_FILTER_SUBMIT),
			onClick: onResetFilters,
		},
		error: {
			title: t(Referral.STUB_ERROR_TITLE),
			subtitle: t(Referral.STUB_ERROR_SUBTITLE),
			buttonText: t(Referral.STUB_ERROR_SUBMIT),
			onClick: refetch,
		},
	};

	return (
		<PageWrapper
			isLoading={isLoadingAllReferrals}
			hasError={isErrorAllReferrals}
			hasData={referralLinks.length > 0}
			roles={['admin']}
			stubs={stubs}
			content={content}
			hasFilters={hasFilters}
			paginationOptions={{
				page: filters.page || 1,
				onChangePage,
				limit: allReferrals?.limit ?? 10,
				total: allReferrals?.total ?? 0,
			}}
		>
			{({ content, pagination }) => (
				<Flex componentType="main" direction="column" gap="24">
					<SearchSection
						to="create"
						searchValue={filters.search}
						onSearch={onChangeSearch}
						hasFilters={hasFilters}
						onResetFilters={onResetFilters}
						showResetFilterButton={hasFilters}
						showRemoveButton={selectedRefs.length > 0}
						renderRemoveButton={() => (
							<DeleteReferralsButton refsToRemove={selectedRefs} onSuccess={clearSelectedRefs} />
						)}
						renderFilter={() => (
							<ReferralsFilters
								filters={filters}
								onChangeIsMy={onChangeIsMy}
								onChangeOwnerId={onChangeOwnerId}
								onChangeSortBy={onChangeSortBy}
								onChangeSortOrder={onChangeSortOrder}
							/>
						)}
					/>
					<Card className={styles.content}>
						{content}
						{pagination}
					</Card>
				</Flex>
			)}
		</PageWrapper>
	);
};

export default ReferralsPage;
