import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, TestQuestions } from '@/shared/config';
import { Flex } from '@/shared/ui/Flex';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { KeywordInput } from '@/shared/ui/KeywordInput';
import { KeywordSelect } from '@/shared/ui/KeywordSelect';
import { Range } from '@/shared/ui/Range';
import { TextArea } from '@/shared/ui/TextArea';

import { SkillSelect } from '@/entities/skill';
import { SpecializationSelect } from '@/entities/specialization';
import { useGetTestQuestionFilterKeywordsQuery } from '@/entities/testQuestion';

import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';
import { TestQuestionStatusField } from '../TestQuestionStatusField/TestQuestionStatusField';
import { TestQuestionVariants } from '../TestQuestionVariants/TestQuestionVariants';

import styles from './TestQuestionFormFields.module.css';

export const TestQuestionFormFields = () => {
	const { t } = useTranslation(i18Namespace.testQuestions);
	const { control, watch } = useFormContext<CreateTestQuestionFormValues>();
	const selectedSpecializations = watch('specializations');

	return (
		<Flex direction="column" gap="40">
			<FormField label={t(TestQuestions.TITLE_SHORT)} direction="column">
				<FormControl name="title" control={control}>
					{(field, hasError) => (
						<Input
							{...field}
							aria-label={t(TestQuestions.TITLE_SHORT)}
							error={hasError}
							maxLength={256}
						/>
					)}
				</FormControl>
			</FormField>

			<FormField label={t(TestQuestions.DESCRIPTION_TITLE)} direction="column">
				<FormControl name="description" control={control}>
					{(field, hasError) => (
						<TextArea
							{...field}
							state={hasError ? 'error' : 'default'}
							className={styles.description}
							limit={1000}
						/>
					)}
				</FormControl>
			</FormField>

			<TestQuestionStatusField />

			<FormField label={t(TestQuestions.RATE_TITLE)}>
				<FormControl name="rate" control={control} className={styles.rate}>
					{(field) => <Range min={1} max={5} step={1} hasScale {...field} />}
				</FormControl>
			</FormField>

			<FormField label={t(TestQuestions.COMPLEXITY_TITLE_SHORT)}>
				<FormControl name="complexity" control={control} className={styles.rate}>
					{(field) => <Range min={1} max={10} step={1} hasScale {...field} />}
				</FormControl>
			</FormField>

			<FormField label={t(TestQuestions.KEYWORDS_TITLE)}>
				<FormControl name="keywords" control={control}>
					{({ onChange, value }) => {
						const currentKeywords = Array.isArray(value) ? value : [];

						return (
							<div className={styles.select}>
								<KeywordSelect
									getKeywordsQuery={useGetTestQuestionFilterKeywordsQuery}
									value={undefined}
									onChange={(keyword) => {
										if (keyword && !currentKeywords.includes(keyword)) {
											onChange([...currentKeywords, keyword]);
										}
									}}
									selectedKeywords={currentKeywords}
									showLabel={false}
									showSelected={false}
									width={360}
									label={t(TestQuestions.KEYWORDS_TITLE)}
								/>
								<KeywordInput
									value={currentKeywords}
									onChange={(newValue) => {
										onChange(newValue);
									}}
								/>
							</div>
						);
					}}
				</FormControl>
			</FormField>

			<FormControl name="variants" control={control}>
				{() => <TestQuestionVariants />}
			</FormControl>

			<FormField label={t(TestQuestions.SPECIALIZATION_TITLE)}>
				<FormControl name="specializations" control={control}>
					{({ onChange, value }) => (
						<div className={styles.select}>
							<SpecializationSelect onChange={onChange} value={value} hasMultiple />
						</div>
					)}
				</FormControl>
			</FormField>

			{selectedSpecializations?.length ? (
				<FormField label={t(TestQuestions.SKILLS_TITLE)}>
					<FormControl name="skills" control={control}>
						{({ onChange, value }) => (
							<div className={styles.select}>
								<SkillSelect
									onChange={onChange}
									value={value}
									selectedSpecializations={selectedSpecializations}
								/>
							</div>
						)}
					</FormControl>
				</FormField>
			) : null}
		</Flex>
	);
};
