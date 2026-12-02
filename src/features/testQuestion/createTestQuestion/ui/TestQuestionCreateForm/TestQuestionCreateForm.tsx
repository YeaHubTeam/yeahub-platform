import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, TestQuestions, Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Checkbox } from '@/shared/ui/Checkbox';
import { Dropdown, Option } from '@/shared/ui/Dropdown';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { KeywordInput } from '@/shared/ui/KeywordInput';
import { KeywordSelect } from '@/shared/ui/KeywordSelect';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';
import { Range } from '@/shared/ui/Range';
import { Text } from '@/shared/ui/Text';
import { TextArea } from '@/shared/ui/TextArea';

import { SkillSelect } from '@/entities/skill';
import { SpecializationSelect } from '@/entities/specialization';
import { TestQuestionStatus, useGetTestQuestionFilterKeywordsQuery } from '@/entities/testQuestion';

import { useCreateTestQuestionMutation } from '../../api/createTestQuestionApi';
import { testQuestionCreateSchema } from '../../lib/validation/testQuestionCreateSchema';
import { CreateTestQuestionBodyRequest } from '../../model/types/testQuestionCreateTypes';

import styles from './TestQuestionCreateForm.module.css';

const defaultValues: CreateTestQuestionBodyRequest = {
	title: '',
	description: '',
	keywords: [],
	status: 'public',
	rate: 3,
	complexity: 5,
	variants: { a: '', b: '' },
	successVariants: [],
	specializations: [],
	skills: [],
};

const variantKeys = ['a', 'b', 'c', 'd', 'e', 'f'] as const;

const TestQuestionVariants = () => {
	const { t } = useTranslation([i18Namespace.testQuestions, i18Namespace.translation]);
	const {
		setValue,
		watch,
		formState: { errors },
	} = useFormContext<CreateTestQuestionBodyRequest>();
	const variants = watch('variants') ?? {};
	const successVariants = watch('successVariants') ?? [];
	const successVariantsError = errors.successVariants?.message;
	const keys = variantKeys.filter((key) => key in variants);

	const onChangeText = (key: string, text: string) => {
		setValue('variants', { ...variants, [key]: text }, { shouldDirty: true, shouldValidate: true });
	};

	const onToggleCorrect = (key: string, checked: boolean) => {
		const next = checked
			? [...successVariants, key]
			: successVariants.filter((item) => item !== key);

		setValue('successVariants', next, { shouldDirty: true, shouldValidate: true });
	};

	const onAdd = () => {
		const nextKey = variantKeys.find((key) => !(key in variants));

		if (!nextKey) return;

		setValue(
			'variants',
			{ ...variants, [nextKey]: '' },
			{ shouldDirty: true, shouldValidate: true },
		);
	};

	const onRemove = (key: string) => {
		const nextVariants = { ...variants };
		delete nextVariants[key];

		setValue('variants', nextVariants, { shouldDirty: true, shouldValidate: true });
		setValue(
			'successVariants',
			successVariants.filter((item) => item !== key),
			{ shouldDirty: true, shouldValidate: true },
		);
	};

	return (
		<Flex direction="column" gap="16">
			{keys.map((key) => (
				<Flex key={key} align="center" gap="12">
					<Input
						value={variants[key] ?? ''}
						onChange={(event) => onChangeText(key, event.target.value)}
					/>
					<Checkbox
						label={t(TestQuestions.VARIANTS_CORRECT)}
						checked={successVariants.includes(key)}
						onChange={(event) => onToggleCorrect(key, event.target.checked)}
					/>
					{keys.length > 2 ? (
						<Button type="button" variant="outline" size="medium" onClick={() => onRemove(key)}>
							{t(Translation.DELETE)}
						</Button>
					) : null}
				</Flex>
			))}
			{keys.length < 6 ? (
				<Button type="button" variant="outline" size="medium" onClick={onAdd}>
					{t(Translation.CREATE)}
				</Button>
			) : null}
			{successVariantsError ? (
				<Text variant="body1" color="red-700">
					{successVariantsError}
				</Text>
			) : null}
		</Flex>
	);
};

const TestQuestionFormFields = () => {
	const { t } = useTranslation(i18Namespace.testQuestions);
	const { control, watch } = useFormContext<CreateTestQuestionBodyRequest>();
	const selectedSpecializations = watch('specializations');

	const statuses: { label: string; value: TestQuestionStatus }[] = [
		{ label: t(TestQuestions.STATUS_PUBLIC), value: 'public' },
		{ label: t(TestQuestions.STATUS_DRAFT), value: 'draft' },
	];

	return (
		<Flex direction="column" gap="40">
			<FormField label={t(TestQuestions.TITLE_SHORT)} direction="column">
				<FormControl name="title" control={control}>
					{(field, hasError) => (
						<TextArea
							{...field}
							state={hasError ? 'error' : 'default'}
							className={styles.title}
							limit={256}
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

			<FormField label={t(TestQuestions.VARIANTS_TITLE)} direction="column">
				<FormControl name="variants" control={control}>
					{() => <TestQuestionVariants />}
				</FormControl>
			</FormField>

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

const TestQuestionCreateFormHeader = () => {
	const { t } = useTranslation(i18Namespace.translation);
	const [createTestQuestion, { isLoading }] = useCreateTestQuestionMutation();
	const { handleSubmit } = useFormContext<CreateTestQuestionBodyRequest>();

	const onCreateTestQuestion = async (data: CreateTestQuestionBodyRequest) => {
		try {
			await createTestQuestion(data).unwrap();
		} catch {
			return;
		}
	};

	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="10">
				<FormCancelButton disabled={isLoading} />
				<Button disabled={isLoading} onClick={handleSubmit(onCreateTestQuestion)}>
					{t(Translation.SAVE)}
				</Button>
			</Flex>
		</Flex>
	);
};

export const TestQuestionCreateForm = () => {
	const methods = useForm<CreateTestQuestionBodyRequest>({
		defaultValues,
		resolver: yupResolver(testQuestionCreateSchema),
		mode: 'onTouched',
	});
	const { isDirty, isSubmitted, isSubmitting } = methods.formState;

	return (
		<FormProvider {...methods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<TestQuestionCreateFormHeader />
					<Card className={styles.content}>
						<TestQuestionFormFields />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
