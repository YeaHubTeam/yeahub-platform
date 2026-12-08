import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, TestQuestions } from '@/shared/config';
import { Button } from '@/shared/ui/Button';
import { Checkbox } from '@/shared/ui/Checkbox';
import { Flex } from '@/shared/ui/Flex';
import { Icon } from '@/shared/ui/Icon';
import { IconButton } from '@/shared/ui/IconButton';
import { Input } from '@/shared/ui/Input';
import { Text } from '@/shared/ui/Text';

import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';

import styles from './TestQuestionVariants.module.css';

const variantKeys = ['a', 'b', 'c', 'd', 'e', 'f'] as const;

export const TestQuestionVariants = () => {
	const { t } = useTranslation(i18Namespace.testQuestions);
	const {
		setValue,
		watch,
		formState: { errors },
	} = useFormContext<CreateTestQuestionFormValues>();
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
		<Flex
			componentType="section"
			aria-label={t(TestQuestions.VARIANTS_TITLE)}
			direction="column"
			gap="20"
			className={styles.section}
		>
			<Flex direction="column" gap="20">
				<Text variant="body5-strong">{t(TestQuestions.VARIANTS_TITLE)}</Text>
				<Text variant="body2" color="black-800">
					{t(TestQuestions.VARIANTS_DESCRIPTION)}
				</Text>
			</Flex>

			<Flex direction="column" gap="40">
				<Flex direction="column" gap="20">
					{keys.map((key, index) => {
						const number = index + 1;
						const title = t(TestQuestions.VARIANTS_OPTION_TITLE, { number });

						return (
							<div key={key} className={styles.row}>
								<Flex direction="column" gap="8">
									<Text variant="body4" color="black-800">
										{title}
									</Text>
									<Text variant="body2" color="black-800" className={styles['option-description']}>
										{t(TestQuestions.VARIANTS_OPTION_DESCRIPTION)}
									</Text>
								</Flex>
								<div className={styles.controls}>
									<Input
										className={styles['answer-input']}
										aria-label={title}
										placeholder={t(TestQuestions.VARIANTS_PLACEHOLDER)}
										value={variants[key] ?? ''}
										onChange={(event) => onChangeText(key, event.target.value)}
									/>
									<Checkbox
										className={styles.checkbox}
										label={t(TestQuestions.VARIANTS_CORRECT)}
										checked={successVariants.includes(key)}
										onChange={(event) => onToggleCorrect(key, event.target.checked)}
									/>
									<IconButton
										type="button"
										variant="destructive-tertiary"
										size="small"
										className={styles['remove-button']}
										aria-label={t(TestQuestions.VARIANTS_REMOVE, { number })}
										disabled={keys.length <= 2}
										icon={<Icon icon="closeCircle" size={20} aria-hidden="true" />}
										onClick={() => onRemove(key)}
									/>
								</div>
							</div>
						);
					})}
				</Flex>
				{keys.length < 6 ? (
					<Flex>
						<Button
							type="button"
							variant="outline"
							size="medium"
							className={styles['add-button']}
							onClick={onAdd}
						>
							{t(TestQuestions.VARIANTS_ADD)}
						</Button>
					</Flex>
				) : null}
			</Flex>

			{successVariantsError ? (
				<Text variant="body1" color="red-700">
					{successVariantsError}
				</Text>
			) : null}
		</Flex>
	);
};
