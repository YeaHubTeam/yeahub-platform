import { ComponentProps, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace, Marketplace } from '@/shared/config';
import { Dropdown, Option } from '@/shared/ui/Dropdown';
import { SelectWithChips } from '@/shared/ui/SelectWithChips';

import { clientTypes } from '../../model/constants/featureFlags';
import { ClientType } from '../../model/types/featureFlag';

export type FeatureFlagClientSelectProps = Omit<
	ComponentProps<typeof Dropdown>,
	'options' | 'type' | 'value' | 'onChange' | 'children'
> & {
	value: string | string[];
	onChange: (value: string[] | string) => void;
	hasMultiple?: boolean;
	disabled?: boolean;
};

type FeatureFlagClientType = {
	id: ClientType | '';
	title: ClientType | string;
};

export const FeatureFlagClientSelect = ({
	onChange,
	value,
	hasMultiple,
	disabled,
}: FeatureFlagClientSelectProps) => {
	const { t } = useTranslation([i18Namespace.featureFlag, i18Namespace.marketplace]);

	const types = clientTypes.map((type) => ({
		id: type,
		title: type,
	}));

	const [selectedTypes, setSelectedTypes] = useState<string[]>(
		Array.isArray(value) ? value : value !== undefined ? [value] : [],
	);

	const handleChangeType = (newValue: string | undefined) => {
		if (disabled || !newValue) return;
		const strValue = newValue;

		if (hasMultiple) {
			const updates = [...selectedTypes, strValue];
			setSelectedTypes(updates);
			onChange(updates);
		} else {
			setSelectedTypes([strValue]);
			onChange(strValue);
		}
	};

	const handleDeleteType = (id: string) => () => {
		if (disabled) return;
		const updates = selectedTypes.filter((typeId) => typeId !== id);
		setSelectedTypes(updates);
		onChange(updates);
	};

	const options = useMemo(() => {
		if (hasMultiple) {
			return (types || [])
				.map((type) => ({
					label: type.title,
					value: String(type.id),
					limit: 100,
				}))
				.filter((type) => !selectedTypes?.includes(type.value));
		} else {
			return (types || []).map((type) => ({
				label: type.title,
				value: String(type.id),
				limit: 100,
			}));
		}
	}, [types, selectedTypes]);

	const typesDictionary = useMemo(() => {
		const emptyType: FeatureFlagClientType = {
			id: '',
			title: t(FeatureFlags.CLIENT_CHOOSE),
		};
		return (types || []).reduce(
			(acc, type) => {
				acc[type.id] = type;
				return acc;
			},
			{ '': emptyType } as Record<string, FeatureFlagClientType>,
		);
	}, [types]);

	if (!hasMultiple) {
		return (
			<>
				<Dropdown
					label={
						options.length
							? t(Marketplace.SELECT_CHOOSE, { ns: i18Namespace.marketplace })
							: t(Marketplace.SELECT_EMPTY, { ns: i18Namespace.marketplace })
					}
					disabled={disabled}
					value={typesDictionary[selectedTypes[0]]?.title ?? ''}
					onSelect={(val) => handleChangeType(String(val))}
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
			title={t(FeatureFlags.CLIENT_SELECTED)}
			options={options}
			onChange={handleChangeType}
			selectedItems={selectedTypes}
			handleDeleteItem={handleDeleteType}
			itemsDictionary={typesDictionary}
			placeholder={options.length ? t(FeatureFlags.CLIENT_CHOOSE) : t(FeatureFlags.SELECT_EMPTY)}
			disabled={disabled}
		/>
	);
};
