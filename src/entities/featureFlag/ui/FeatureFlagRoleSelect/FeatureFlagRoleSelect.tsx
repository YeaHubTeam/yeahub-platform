import { ComponentProps, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace, Marketplace, User } from '@/shared/config';
import { Dropdown, Option } from '@/shared/ui/Dropdown';
import { SelectWithChips } from '@/shared/ui/SelectWithChips';

import { convertRoleNameToEnumKey, useGetUserRolesListQuery } from '@/entities/user/@x/featureFlag';

export type FeatureFlagRoleSelectProps = Omit<
	ComponentProps<typeof Dropdown>,
	'options' | 'type' | 'value' | 'onChange' | 'children'
> & {
	value: string | string[];
	onChange: (value: string[] | string) => void;
	hasMultiple?: boolean;
	disabled?: boolean;
};

type FeatureFlagRoleType = {
	id: number;
	title: string;
};

export const FeatureFlagRoleSelect = ({
	onChange,
	value,
	hasMultiple,
	disabled,
}: FeatureFlagRoleSelectProps) => {
	const { t } = useTranslation([i18Namespace.featureFlag, i18Namespace.user]);

	const { data } = useGetUserRolesListQuery();

	const roles = data?.map((role) => ({
		id: role.id,
		title: t(User[convertRoleNameToEnumKey(role.name)], { ns: i18Namespace.user }),
	}));

	const selectedRoles = useMemo<string[]>(() => {
		if (Array.isArray(value)) return value;
		if (value !== undefined && value !== '') return [value];
		return [];
	}, [value]);

	const handleChangeRole = (newValue: string | undefined) => {
		if (disabled || !newValue) return;
		const strValue = newValue;

		if (hasMultiple) {
			const updates = [...selectedRoles, strValue];
			onChange(updates);
		} else {
			onChange(strValue);
		}
	};

	const handleDeleteRole = (id: string) => () => {
		if (disabled) return;
		const updates = selectedRoles.filter((roleId) => roleId !== id);
		onChange(updates);
	};

	const options = useMemo(() => {
		if (hasMultiple) {
			return (roles || [])
				.map((role) => ({
					label: role.title,
					value: String(role.id),
					limit: 100,
				}))
				.filter((role) => !selectedRoles?.includes(role.value));
		} else {
			return (roles || []).map((role) => ({
				label: role.title,
				value: String(role.id),
				limit: 100,
			}));
		}
	}, [roles, selectedRoles]);

	const rolesDictionary = useMemo(() => {
		const emptyRole: FeatureFlagRoleType = {
			id: 0,
			title: t(FeatureFlags.ROLES_CHOOSE),
		};
		return (roles || []).reduce(
			(acc, role) => {
				acc[role.id] = role;
				return acc;
			},
			{ '0': emptyRole } as Record<string, FeatureFlagRoleType>,
		);
	}, [roles]);

	if (!hasMultiple) {
		return (
			<>
				<Dropdown
					label={options.length ? t(Marketplace.SELECT_CHOOSE) : t(Marketplace.SELECT_EMPTY)}
					disabled={disabled}
					value={rolesDictionary[selectedRoles[0]]?.title ?? ''}
					onSelect={(val) => handleChangeRole(String(val))}
				>
					{options.map((option) => (
						<Option value={option.value} label={option.label} key={option.label} />
					))}
				</Dropdown>
			</>
		);
	}

	return (
		<SelectWithChips
			title={t(FeatureFlags.ROLES_SELECTED)}
			options={options}
			onChange={handleChangeRole}
			selectedItems={selectedRoles}
			handleDeleteItem={handleDeleteRole}
			itemsDictionary={rolesDictionary}
			placeholder={options.length ? t(FeatureFlags.ROLES_CHOOSE) : t(FeatureFlags.SELECT_EMPTY)}
			disabled={disabled}
		/>
	);
};
