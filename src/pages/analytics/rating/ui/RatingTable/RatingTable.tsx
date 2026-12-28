import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import { i18Namespace } from '@/shared/config';
import { TableV2 } from '@/shared/ui/TableV2';

import type { GetPositionProfileResponse, Rating } from '@/entities/rating';

import { getRatingColumns, RatingRow } from '../../lib/getRatingColumns';

import styles from './RatingTable.module.css';

interface RatingTableProps {
	ratings: Rating[];
	profileRating?: GetPositionProfileResponse;
	allQuestions?: number;
}

export const RatingTable = ({ ratings, profileRating, allQuestions }: RatingTableProps) => {
	const { t } = useTranslation([
		i18Namespace.analytics,
		i18Namespace.specialization,
		i18Namespace.user,
	]);

	const rows = ratings.map((user) => ({
		...user,
		medal: user.place,
	}));

	const isCurrentUserInTable = rows.some((user) => user.userId === profileRating?.userId);

	let tableRows = rows;

	if (!isCurrentUserInTable && profileRating) {
		tableRows = [
			...rows,
			{
				...profileRating,
				medal: profileRating.place,
				avatarUrl: profileRating.imageSrc,
			},
		];
	}

	const getRowClassName = (row: RatingRow) => {
		if (row.userId !== profileRating?.userId) {
			return '';
		}

		return classNames(styles['current-user'], {
			[styles['extra-row']]: !isCurrentUserInTable,
		});
	};

	return (
		<div className={styles['rating-table']}>
			<TableV2
				data={tableRows}
				columns={getRatingColumns(t, allQuestions)}
				getRowId={(row) => row.userId}
				getRowClassName={getRowClassName}
			/>
		</div>
	);
};
