import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Referral } from '@/shared/config';
import { formatDate, SelectedAdminEntities } from '@/shared/libs';
import { type TableRowId, TableV2, type TableColumn } from '@/shared/ui/TableV2';

import { RefLink } from '@/entities/referral';

import { useDeleteReferralMutation } from '@/features/referral/deleteReferral';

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
	const { t } = useTranslation([i18Namespace.referral]);
	const [deleteRefLink] = useDeleteReferralMutation();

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
			header: t(Referral.PROMO_TITLE),
			width: '15%',
		},
		{
			id: 'url',
			header: t(Referral.LINK_TITLE),
			width: 'auto',
		},
		{
			id: 'ownerUsername',
			header: t(Referral.OWNER_TITLE),
			width: '15%',
		},
		{
			id: 'linkedCount',
			header: t(Referral.COUNT),
			width: '10%',
		},
		{
			id: 'amountSum',
			header: t(Referral.SUM),
			width: '10%',
		},
		{
			id: 'createdAt',
			header: t(Referral.DATE),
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
			actions={['detail', 'edit', 'delete', 'copy']}
			entity="referrals"
			onDelete={(id) => deleteRefLink(String(id))}
		/>
	);
};
