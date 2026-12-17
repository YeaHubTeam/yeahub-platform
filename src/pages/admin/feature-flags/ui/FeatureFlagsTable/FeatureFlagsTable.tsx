import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { FeatureFlags, i18Namespace, ROUTES, Translation } from '@/shared/config';
import { formatDate, route, SelectedAdminEntities } from '@/shared/libs';
import { Flex } from '@/shared/ui/Flex';
import { Icon } from '@/shared/ui/Icon';
import { IconButton } from '@/shared/ui/IconButton';
import { Popover, PopoverMenuItem } from '@/shared/ui/Popover';
import { StatusChip } from '@/shared/ui/StatusChip';
import { Switch } from '@/shared/ui/Switch';
import { Table } from '@/shared/ui/Table';
import { TableCellLink } from '@/shared/ui/TableCellLink';

import { clientTypeColors, FeatureFlagApiItem } from '@/entities/featureFlag';
import { UserRolesList } from '@/entities/user';

import { DeleteFlagButton } from '@/features/featureFlag/deleteFlag';

interface FeatureFlagsTableProps {
	featureFlags: FeatureFlagApiItem[];
	selectedFlags?: SelectedAdminEntities<string>;
	onSelectFlags?: (ids: SelectedAdminEntities<string>) => void;
}

export const FeatureFlagsTable = ({
	featureFlags,
	selectedFlags,
	onSelectFlags,
}: FeatureFlagsTableProps) => {
	const navigate = useNavigate();

	const { t } = useTranslation([i18Namespace.featureFlag, i18Namespace.translation]);

	const flagsWithTitle = featureFlags.map((flag) => ({ ...flag, title: flag.flag }));

	const renderTableColumnWidths = () => {
		const columnWidths = {
			flag: 'auto',
			description: '25%',
			roles: '10%',
			clientType: '10%',
			enabled: '15%',
			createdAt: '20%',
		};

		return Object.values(columnWidths)?.map((width, idx) => <col key={idx} style={{ width }} />);
	};

	const renderTableHeader = () => {
		const columns = {
			flag: t(FeatureFlags.TABLE_FLAG),
			description: t(FeatureFlags.TABLE_DESCRIPTION),
			roles: t(FeatureFlags.TABLE_ROLES),
			clientType: t(FeatureFlags.TABLE_CLIENT),
			enabled: t(FeatureFlags.TABLE_ACTIVITY),
			createdAt: t(FeatureFlags.TABLE_CREATED),
		};

		return Object.entries(columns)?.map(([k, v]) => <td key={k}>{v}</td>);
	};

	const renderTableBody = (flag: FeatureFlagApiItem) => {
		const columns = {
			flag: <TableCellLink to={flag.id} text={flag.flag} />,
			description: flag.description,
			roles: <UserRolesList userRoles={flag.roles} />,
			clientType: (
				<StatusChip
					status={{ variant: clientTypeColors[flag.clientType], text: flag.clientType }}
				/>
			),
			enabled: <Switch checked={flag.enabled} onChange={() => {}} disabled />,
			createdAt: formatDate(new Date(flag.createdAt), 'dd.MM.yyyy'),
		};

		return Object.entries(columns)?.map(([k, v]) => <td key={k}>{v}</td>);
	};

	const renderActions = (flag: FeatureFlagApiItem) => {
		const menuItems: PopoverMenuItem[] = [
			{
				icon: <Icon icon="eye" size={24} />,
				title: 'Посмотреть',
				onClick: () => {
					navigate(route(ROUTES.admin['feature-flags'].details.route, flag.id));
				},
			},
			{
				icon: <Icon icon="pen" size={24} />,
				title: 'Редактировать',
				onClick: () => {
					navigate(route(ROUTES.admin['feature-flags'].edit.route, flag.id));
				},
				tooltip: {
					color: 'red',
					text: t(Translation.TOOLTIP_COLLECTION_DISABLED_INFO, { ns: i18Namespace.translation }),
				},
			},
			{
				renderComponent: () => <DeleteFlagButton flagId={flag.id} />, //TODO: Удалять флаг только если он неактивен!
			},
		];

		return (
			<Flex gap="4">
				<Popover menuItems={menuItems}>
					{({ onToggle }) => (
						<IconButton
							aria-label="go to details"
							form="square"
							icon={<Icon icon="dotsThreeVertical" size={20} />}
							size="medium"
							variant="tertiary"
							onClick={onToggle}
						/>
					)}
				</Popover>
			</Flex>
		);
	};

	return (
		<Table
			renderTableColumnWidths={renderTableColumnWidths}
			renderTableHeader={renderTableHeader}
			renderTableBody={renderTableBody}
			hasCopyButton
			items={flagsWithTitle}
			selectedItems={selectedFlags}
			onSelectItems={onSelectFlags}
			renderActions={renderActions}
		/>
	);
};
