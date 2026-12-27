import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, TestQuestions } from '@/shared/config';
import { Dropdown, Option } from '@/shared/ui/Dropdown';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';

import { TestQuestionStatus } from '@/entities/testQuestion';

import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';

export const TestQuestionStatusField = () => {
	const { t } = useTranslation(i18Namespace.testQuestions);
	const { control } = useFormContext<CreateTestQuestionFormValues>();

	const statuses: { label: string; value: TestQuestionStatus }[] = [
		{ label: t(TestQuestions.STATUS_PUBLIC), value: 'public' },
		{ label: t(TestQuestions.STATUS_DRAFT), value: 'draft' },
	];

	return (
		<FormField label={t(TestQuestions.STATUS_TITLE)}>
			<FormControl name="status" control={control}>
				{({ onChange, value }) => (
					<Dropdown
						width={320}
						label={t(TestQuestions.STATUS_TITLE)}
						onSelect={(val) => onChange(String(val))}
						value={statuses.find((status) => status.value === value)?.label || ''}
					>
						{statuses.map((option) => (
							<Option value={option.value} label={option.label} key={option.value} />
						))}
					</Dropdown>
				)}
			</FormControl>
		</FormField>
	);
};
