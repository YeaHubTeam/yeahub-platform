import { ProgressBarColor } from '@/shared/ui/ProgressBar';

export const getColorByAnswerCount = (answerCount: number): ProgressBarColor => {
	if (answerCount < 50) return 'green';
	if (answerCount < 80) return 'yellow';
	return 'red';
};
