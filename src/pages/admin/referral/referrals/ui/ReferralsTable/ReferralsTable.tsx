import { useCallback, useMemo } from 'react';

import { formatDate, SelectedAdminEntities } from '@/shared/libs';
import { type TableRowId, TableV2, type TableColumn } from '@/shared/ui/TableV2';

import { RefLink } from '@/entities/referral';

interface ReferralTableRow {
	id: string;
	refCode: string;
	url: string;
	ownerUsername: string;
	linkedCount: number;
	amountSum: number;
	createdAt: string;
}

interface ReferralsTableProps {
	referrals?: RefLink[];
	selectedRefs?: SelectedAdminEntities<string>;
	onSelectedRefs?: (ids: SelectedAdminEntities<string>) => void;
}

export const ReferralsTable = ({
	referrals,
	selectedRefs,
	onSelectedRefs,
}: ReferralsTableProps) => {
	const tableData: ReferralTableRow[] =
		referrals?.map((ref) => ({
			id: ref.id,
			refCode: ref.refCode,
			url: ref.url,
			ownerUsername: ref.ownerUsername,
			linkedCount: ref.linkedCount,
			amountSum: ref.amountSum,
			createdAt: ref.createdAt ? formatDate(new Date(ref.createdAt), 'dd.MM.yyyy') : '',
		})) ?? [];

	const colums: Array<TableColumn<ReferralTableRow>> = [
		{
			id: 'refCode',
			header: 'Промокод',
			width: '15%',
		},
		{
			id: 'url',
			header: 'Ссылка',
			width: 'auto',
		},
		{
			id: 'ownerUsername',
			header: 'Владелец',
			width: '15%',
		},
		{
			id: 'linkedCount',
			header: 'Количество',
			width: '10%',
		},
		{
			id: 'amountSum',
			header: 'Сумма',
			width: '10%',
		},
		{
			id: 'createdAt',
			header: 'Дата создания',
			width: '15%',
		},
	];

	const selectedRowIds = selectedRefs?.map((ref) => ref.id);

	const selectedById = useMemo(() => {
		const byId = new Map<string, { id: string; title?: string }>();

		selectedRefs?.forEach((ref) => byId.set(ref.id, ref));

		referrals?.forEach((ref) => {
			byId.set(ref.id, { id: ref.id, title: ref.refCode });
		});

		return byId;
	}, [referrals, selectedRefs]);

	const onSelectedRowIdsChange = useCallback(
		(ids: TableRowId[]) => {
			const selected = ids
				.map((id) => selectedById.get(String(id)))
				.filter((item): item is { id: string; title?: string } => Boolean(item));

			onSelectedRefs?.(selected);
		},
		[onSelectedRefs, selectedById],
	);
	return (
		<TableV2
			data={tableData}
			columns={colums}
			selectedRowIds={selectedRowIds}
			onSelectedRowIdsChange={onSelectedRowIdsChange}
			actions={['copy']}
		/>
	);
};
