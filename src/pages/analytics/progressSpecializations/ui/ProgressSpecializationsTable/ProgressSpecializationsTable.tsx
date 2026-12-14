import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Specializations } from '@/shared/config';
import { TableColumn, TableV2 } from '@/shared/ui/TableV2';

import { GeneralProgressItem } from '@/entities/question';

import styles from './ProgressSpecializationsTable.module.css';

interface ProgressSpecializationRow {
	id: number;
	number: number;
	title: string;
	skillCount: number;
	questionCount: number;
	averageProgress: number;
}

interface ProgressSpecializationsTableProps {
	items: GeneralProgressItem[];
	page: number;
}

export const ProgressSpecializationsTable = ({
	items,
	page,
}: ProgressSpecializationsTableProps) => {
	const { t } = useTranslation(i18Namespace.specialization);

	const rows = useMemo(() => {
		return items.map((item, index) => {
			return {
				id: item.specialization.id,
				title: item.specialization.title,
				number: (page - 1) * 10 + index + 1,
				skillCount: item.skillCount,
				questionCount: item.questionCount,
				averageProgress: item.averageProgress,
			};
		});
	}, [items, page]);

	const columns: Array<TableColumn<ProgressSpecializationRow>> = [
		{
			id: 'number',
			header: '№',
			width: '60px',
		},
		{
			id: 'title',
			header: t(Specializations.PROGRESS_TABLE_SPECIALIZATION),
		},
		{
			id: 'skillCount',
			header: t(Specializations.PROGRESS_TABLE_SKILLS),
			width: '110px',
		},
		{
			id: 'questionCount',
			header: t(Specializations.PROGRESS_TABLE_QUESTIONS),
			width: '110px',
		},
		{
			id: 'averageProgress',
			header: t(Specializations.PROGRESS_TABLE_PROGRESS),
			width: '110px',
			cell: ({ row }) => `${row.averageProgress}%`,
		},
	];

	return (
		<div className={styles['table-wrapper']}>
			<TableV2 columns={columns} data={rows} />
		</div>
	);
};
