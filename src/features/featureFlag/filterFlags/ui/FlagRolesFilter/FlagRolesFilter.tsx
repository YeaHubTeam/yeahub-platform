import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace, User } from '@/shared/config';
import { BaseFilterItem, BaseFilterSection } from '@/shared/ui/BaseFilterSection';

import { convertRoleNameToEnumKey, useGetUserRolesListQuery } from '@/entities/user';

interface FlagRolesFilterProps {
	selectedRoleIds?: number[];
	onChangeRoleIds: (roleIds?: number[]) => void;
}

export const FlagRolesFilter = ({ selectedRoleIds, onChangeRoleIds }: FlagRolesFilterProps) => {
	const { t } = useTranslation([i18Namespace.user, i18Namespace.featureFlag]);

	const { data: roles = [], isLoading } = useGetUserRolesListQuery();

	const selectedIds = selectedRoleIds || [];

	const preparedData: BaseFilterItem<number>[] = roles.map((role) => ({
		id: role.id,
		title: t(User[convertRoleNameToEnumKey(role.name)]),
		active: selectedIds.includes(role.id),
	}));

	const onToggleRole = (roleId: number) => {
		const isSelected = selectedIds.includes(roleId);
		const updatedRoleIds = isSelected
			? selectedIds.filter((id) => id !== roleId)
			: [...selectedIds, roleId];

		onChangeRoleIds(updatedRoleIds.length > 0 ? updatedRoleIds : undefined);
	};

	return (
		<BaseFilterSection
			title={t(FeatureFlags.TABLE_ROLES, { ns: i18Namespace.featureFlag })}
			data={preparedData}
			onClick={onToggleRole}
			disabled={isLoading}
		/>
	);
};
