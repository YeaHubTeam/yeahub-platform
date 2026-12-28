import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace } from '@/shared/config';
import { Flex } from '@/shared/ui/Flex';
import { SearchInput } from '@/shared/ui/SearchInput';

import { FlagsFilterParams } from '@/entities/featureFlag';

import { FlagActivityFilter } from '../FlagActivityFilter/FlagActivityFilter';
import { FlagClientFilter } from '../FlagClientFilter/FlagClientFilter';
import { FlagRolesFilter } from '../FlagRolesFilter/FlagRolesFilter';

interface FlagsFiltersProps {
	filters: FlagsFilterParams;
	onChangeSearch: (search: FlagsFilterParams['search']) => void;
	onChangeRoleIds: (roleIds?: FlagsFilterParams['roleIds']) => void;
	onChangeClientType: (clientType?: FlagsFilterParams['clientType']) => void;
	onChangeEnabled: (enabled?: FlagsFilterParams['enabled']) => void;
}

export const FlagsFilters = ({
	filters,
	onChangeSearch,
	onChangeRoleIds,
	onChangeClientType,
	onChangeEnabled,
}: FlagsFiltersProps) => {
	const { search, roleIds, clientType, enabled } = filters;
	const { t } = useTranslation(i18Namespace.featureFlag);

	return (
		<Flex direction="column" gap="24">
			<SearchInput
				placeholder={t(FeatureFlags.SEARCH_PLACEHOLDER)}
				onSearch={onChangeSearch}
				currentValue={search}
			/>
			<FlagRolesFilter selectedRoleIds={roleIds} onChangeRoleIds={onChangeRoleIds} />
			<FlagClientFilter selectedType={clientType} onChangeType={onChangeClientType} />
			<FlagActivityFilter selectedActivity={enabled} onChangeActivity={onChangeEnabled} />
		</Flex>
	);
};
