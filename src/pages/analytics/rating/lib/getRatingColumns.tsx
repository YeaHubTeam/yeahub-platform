import type { TFunction } from 'i18next';

import { Analytics, i18Namespace, Specializations, User } from '@/shared/config';
import { Avatar } from '@/shared/ui/Avatar';
import { Flex } from '@/shared/ui/Flex';
import { TableColumn } from '@/shared/ui/TableV2';

import type { Rating } from '@/entities/rating';

export type RatingRow = Rating & {
	medal: number;
};

export const getRatingColumns = (t: TFunction, allQuestions?: number): TableColumn<RatingRow>[] => [
	{
		id: 'place',
		header: t(Specializations.PROGRESS_TABLE_NUMBER, { ns: i18Namespace.specialization }),
	},
	{
		id: 'medal',
		header: t(Analytics.RATING_TABLE_PLACE),
		cell: ({ row }) => {
			switch (row.medal) {
				case 1:
					return '🥇';
				case 2:
					return '🥈';
				case 3:
					return '🥉';
				default:
					return null;
			}
		},
	},
	{
		id: 'username',
		header: t(User.USER_NAME, { ns: i18Namespace.user }),
		cell: ({ row }) => (
			<Flex gap="8" align="center">
				<Avatar image={row.avatarUrl} size={24} />
				<span>{row.username}</span>
			</Flex>
		),
	},
	{
		id: 'ratingPoints',
		header: t(Analytics.RATING_TABLE_QUESTIONS_STUDIED),
		cell: ({ row }) => (
			<span>
				{row.ratingPoints * 10}/{allQuestions ?? '—'}
			</span>
		),
	},
	{
		id: 'progress',
		header: t(Specializations.PROGRESS_TABLE_PROGRESS, { ns: i18Namespace.specialization }),
		cell: ({ row }) => {
			const color = row.progress >= 70 ? 'green' : row.progress >= 30 ? 'yellow' : 'red';

			return (
				<Flex direction="column">
					<span>{row.progress}%</span>
					<progress value={row.progress} max={100} style={{ accentColor: color }} />
				</Flex>
			);
		},
	},
];
