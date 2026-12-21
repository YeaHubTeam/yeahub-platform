import { useTranslation } from 'react-i18next';

import { i18Namespace, Referral } from '@/shared/config';
import { useCurrentProject } from '@/shared/libs';
import { BaseFilterItem, BaseFilterSection } from '@/shared/ui/BaseFilterSection';
import { Flex } from '@/shared/ui/Flex';
import { Switch } from '@/shared/ui/Switch';

import { UserSelect } from '@/entities/user';

import { RefFilterParams } from '../model/types/filters';

interface ReferralsFiltersProps {
	filters: RefFilterParams;
	onChangeIsMy: (isMy?: RefFilterParams['isMy']) => void;
	onChangeOwnerId: (ownerId?: RefFilterParams['ownerId']) => void;
	onChangeSortBy: (sortBy?: RefFilterParams['sortBy']) => void;
	onChangeSortOrder: (sortOrder?: RefFilterParams['sortOrder']) => void;
}

export const ReferralsFilters = ({
	filters,
	onChangeIsMy,
	onChangeOwnerId,
	onChangeSortBy,
	onChangeSortOrder,
}: ReferralsFiltersProps) => {
	const { isMy, ownerId, sortBy, sortOrder } = filters;

	const { t } = useTranslation(i18Namespace.referral);

	const project = useCurrentProject();

	const sortByItems: BaseFilterItem<RefFilterParams['sortBy']>[] = [
		{ id: 'linkedCount', title: t(Referral.COUNT), active: sortBy === 'linkedCount' },
		{ id: 'amountSum', title: t(Referral.SUM), active: sortBy === 'amountSum' },
		{ id: 'createdAt', title: t(Referral.DATE), active: sortBy === 'createdAt' },
		{ id: 'refCode', title: t(Referral.PROMO_TITLE), active: sortBy === 'refCode' },
	];

	const sortOrderItems: BaseFilterItem<RefFilterParams['sortOrder']>[] = [
		{ id: 'ASC', title: t(Referral.ASC), active: sortOrder === 'ASC' },
		{ id: 'DESC', title: t(Referral.DESC), active: sortOrder === 'DESC' },
	];

	return (
		<Flex direction="column" gap="24">
			{project === 'admin' && onChangeIsMy && (
				<Switch
					checked={!!isMy}
					onChange={(e) => onChangeIsMy(e.target.checked)}
					label={t(Referral.MY_REFERRALS)}
				/>
			)}
			<UserSelect
				onChange={onChangeOwnerId}
				value={ownerId}
				title={t(Referral.OWNER_TITLE)}
				placeholder={t(Referral.OWNER_PLACEHOLDER)}
				disabled={!!isMy}
			/>
			<BaseFilterSection
				title={t(Referral.SORT_BY)}
				data={sortByItems}
				onClick={(id) => onChangeSortBy(sortBy === id ? undefined : id)}
			/>
			<BaseFilterSection
				title={t(Referral.SORT_ORDER)}
				data={sortOrderItems}
				onClick={(id) => onChangeSortOrder(sortOrder === id ? undefined : id)}
			/>
		</Flex>
	);
};
