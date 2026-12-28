import { useTranslation } from 'react-i18next';

import { Analytics, i18Namespace, ROUTES } from '@/shared/config';
import { useScreenSize } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { useGetQuestionsMostDifficultBySpecIdQuery } from '@/entities/question';

import { MostDifficultQuestionItem } from '../MostDifficultQuestionItem/MostDifficultQuestionItem';

import styles from './MostDifficultQuestionsWidget.module.css';
import { MostDifficultQuestionsWidgetSkeleton } from './MostDifficultQuestionsWidget.skeleton';

interface MostDifficultQuestionsWidgetProps {
	specId: number;
}

export const MostDifficultQuestionsWidget = ({ specId }: MostDifficultQuestionsWidgetProps) => {
	const { t } = useTranslation(i18Namespace.analytics);
	const { isMobile } = useScreenSize();
	const { data: question, isLoading } = useGetQuestionsMostDifficultBySpecIdQuery({
		specId,
		limit: isMobile ? 3 : 6,
	});

	if (isLoading) return <MostDifficultQuestionsWidgetSkeleton />;
	return (
		<Card
			className={styles.card}
			title={t(Analytics.MOST_DIFFICULT_QUESTIONS_TITLE_WIDGET, {
				text: question?.data.specialization.title,
			})}
			isActionPositionBottom
			actionRoute={ROUTES.analytics.page}
		>
			<Flex componentType="ul" direction="column" gap="12">
				{(question?.data.topStat ?? []).map((stat) => (
					<li key={stat.questionId}>
						<MostDifficultQuestionItem stat={stat} />
					</li>
				))}
			</Flex>
		</Card>
	);
};
