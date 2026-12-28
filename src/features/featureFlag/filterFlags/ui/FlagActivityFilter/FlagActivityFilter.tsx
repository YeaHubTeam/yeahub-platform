import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace } from '@/shared/config';
import { BaseFilterItem, BaseFilterSection } from '@/shared/ui/BaseFilterSection';

interface FlagActivityFilterProps {
	selectedActivity?: boolean;
	onChangeActivity: (activity?: boolean) => void;
}

export const FlagActivityFilter = ({
	selectedActivity,
	onChangeActivity,
}: FlagActivityFilterProps) => {
	const { t } = useTranslation(i18Namespace.featureFlag);

	const preparedData: BaseFilterItem<boolean>[] = [
		{
			id: true,
			title: t(FeatureFlags.FILTER_ENABLED_TRUE),
			active: selectedActivity === true,
		},
		{
			id: false,
			title: t(FeatureFlags.FILTER_ENABLED_FALSE),
			active: selectedActivity === false,
		},
	];

	const onToggleActivity = (id: boolean) => {
		onChangeActivity(selectedActivity === id ? undefined : id);
	};

	return (
		<BaseFilterSection
			title={t(FeatureFlags.TABLE_ACTIVITY)}
			data={preparedData}
			onClick={onToggleActivity}
		/>
	);
};
