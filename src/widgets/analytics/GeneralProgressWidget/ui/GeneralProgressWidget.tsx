import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { i18Namespace, ROUTES, Specializations } from '@/shared/config';
import { useAppSelector } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { Text } from '@/shared/ui/Text';

import { getSpecializationId } from '@/entities/profile';
import { useGetGeneralProgressQuery } from '@/entities/question';

import styles from './GeneralProgressWidget.module.css';
import { GeneralProgressWidgetSkeleton } from './GeneralProgressWidget.skeleton';

interface GeneralProgressWidgetProps {
	className?: string;
}

export const GeneralProgressWidget = ({ className }: GeneralProgressWidgetProps) => {
	const { t } = useTranslation(i18Namespace.specialization);
	const specializationId = useAppSelector(getSpecializationId);

	const { data, isLoading } = useGetGeneralProgressQuery({}, { skip: !specializationId });

	if (isLoading) return <GeneralProgressWidgetSkeleton className={className} />;

	const items = data?.data ?? [];

	return (
		<Card withOutsideShadow className={classNames(styles.card, className)}>
			<Flex direction="column" gap="20">
				<Text variant="body5-accent" color="black-900">
					{t(Specializations.PROGRESS_TITLE)}
				</Text>
				<Flex direction="column" className={styles['table-box']}>
					<Flex align="center" className={classNames(styles.row, styles['header-row'])}>
						<span className={styles['col-name']}>
							{t(Specializations.PROGRESS_TABLE_SPECIALIZATION)}
						</span>
						<span className={styles['col-stat']}>{t(Specializations.PROGRESS_TABLE_SKILLS)}</span>
						<span className={styles['col-stat']}>
							{t(Specializations.PROGRESS_TABLE_QUESTIONS)}
						</span>
						<span className={styles['col-stat']}>{t(Specializations.PROGRESS_TABLE_PROGRESS)}</span>
					</Flex>
					{items.map((item) => (
						<Flex
							key={item.specialization.id}
							align="center"
							className={classNames(styles.row, {
								[styles['active-row']]: item.specialization.id === specializationId,
							})}
						>
							<span className={styles['col-name']}>{item.specialization.title}</span>
							<span className={styles['col-stat']}>{item.skillCount}</span>
							<span className={styles['col-stat']}>{item.questionCount}</span>
							<span className={styles['col-stat']}>{`${item.averageProgress}%`}</span>
						</Flex>
					))}
				</Flex>
				<Flex className={styles.footer}>
					<Link to={ROUTES.analytics.progressSpecializations.page} className={styles.link}>
						<Flex align="center" gap="8">
							<Text variant="body3-accent" color="purple-700">
								{t(Specializations.PROGRESS_DETAIL)}
							</Text>
							<Text variant="body3-accent" color="purple-700">
								→
							</Text>
						</Flex>
					</Link>
				</Flex>
			</Flex>
		</Card>
	);
};
