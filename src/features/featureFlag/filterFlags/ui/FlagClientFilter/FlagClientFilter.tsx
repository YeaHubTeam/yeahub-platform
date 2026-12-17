import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace } from '@/shared/config';
import { BaseFilterSection } from '@/shared/ui/BaseFilterSection';

import { ClientType, clientTypes } from '@/entities/featureFlag';

interface FlagClientFilterProps {
	selectedType?: ClientType;
	onChangeType: (type?: ClientType) => void;
}

export const FlagClientFilter = ({ selectedType = 'WEB', onChangeType }: FlagClientFilterProps) => {
	const { t } = useTranslation(i18Namespace.featureFlag);

	const preparedData = clientTypes.map((type) => ({
		id: type,
		title: type,
		active: selectedType === type,
	}));

	const onToggleType = (type: ClientType) => {
		onChangeType(selectedType === type ? undefined : type);
	};

	return (
		<BaseFilterSection
			title={t(FeatureFlags.TABLE_CLIENT)}
			data={preparedData}
			onClick={onToggleType}
		/>
	);
};
