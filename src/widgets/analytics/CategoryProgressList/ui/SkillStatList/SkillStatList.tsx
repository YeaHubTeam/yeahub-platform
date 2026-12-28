import { useTranslation } from 'react-i18next';

import { Analytics, i18Namespace, ROUTES } from '@/shared/config';
import { useAppSelector } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { getSpecializationId } from '@/entities/profile';
import { useGetLearnedQuestionsBySkillStatQuery } from '@/entities/question/api/questionApi';

import { SkillStatItem } from '../SkillStatItem/SkillStatItem';

import styles from './SkillStatList.module.css';
import { SkillStatListSkeleton } from './SkillStatList.skeleton';

export interface SkillStatListProps {
	className?: string;
}

export const SkillStatList = ({ className }: SkillStatListProps) => {
	const { t } = useTranslation(i18Namespace.analytics);

	const specializationId = useAppSelector(getSpecializationId);

	const { data, isLoading } = useGetLearnedQuestionsBySkillStatQuery({
		specializationId,
	});

	if (isLoading) return <SkillStatListSkeleton />;

	return (
		<Card
			className={className}
			title={t(Analytics.SKILL_STAT_TITLE)}
			withOutsideShadow
			actionRoute={ROUTES.analytics.skills.page}
			isActionPositionBottom
		>
			<Flex className={styles['items-group']} justify="start" gap="4">
				{(data || []).map((item) => (
					<SkillStatItem key={item.category} progressData={item} />
				))}
			</Flex>
		</Card>
	);
};
