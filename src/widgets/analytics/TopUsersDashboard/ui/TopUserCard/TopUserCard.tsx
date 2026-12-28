import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { Text } from '@/shared/ui/Text';

import { AvatarWithProgress } from '@/widgets/analytics/TopUsersDashboard/ui/AvatarWithProgress/AvatarWithProgress';

import styles from './TopUsersCard.module.css';

interface TopUserCardProps {
	avatar: string;
	name: string;
	score: number;
	maxScore: number;
	rank: 1 | 2 | 3;
	progress: number;
}

const RANK_CONFIG = {
	1: {
		medal: '🥇',
		avatarSize: 96,
	},
	2: {
		medal: '🥈',
		avatarSize: 77,
	},
	3: {
		medal: '🥉',
		avatarSize: 68,
	},
};

export const TopUserCard = ({
	avatar,
	name,
	score,
	maxScore,
	rank,
	progress,
}: TopUserCardProps) => {
	const config = RANK_CONFIG[rank];

	return (
		<Flex direction="column" align="center" gap="8" className={styles.container}>
			<Flex align="center" justify="center" className={styles['avatar-wrapper']}>
				<AvatarWithProgress avatar={avatar} size={config.avatarSize} progress={progress} />
			</Flex>

			<Card
				size="small"
				className={styles.card}
				classNameContent={styles['card-content']}
				withOutsideShadow
			>
				<Flex align="center" justify="center" className={styles['user-info']}>
					<Text variant="body1">{config.medal}</Text>
					<Text className={styles.name} variant="body2">
						{name}
					</Text>
				</Flex>

				<Text className={styles.score} variant="body2">
					{score * 10}/{maxScore}
				</Text>
			</Card>
		</Flex>
	);
};
