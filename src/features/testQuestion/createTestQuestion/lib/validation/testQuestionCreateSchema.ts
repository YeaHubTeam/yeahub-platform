import * as yup from 'yup';

import { i18n, Translation } from '@/shared/config';

import { TestQuestionStatus } from '@/entities/testQuestion';

import { CreateTestQuestionBodyRequest } from '../../model/types/testQuestionCreateTypes';

const variantKeys = ['a', 'b', 'c', 'd', 'e', 'f'] as const;

export const testQuestionCreateSchema: yup.ObjectSchema<CreateTestQuestionBodyRequest> = yup
	.object()
	.shape({
		title: yup
			.string()
			.required(i18n.t(Translation.VALIDATION_REQUIRED))
			.trim()
			.min(20, ({ min }) => i18n.t(Translation.VALIDATION_LENGTH_MIN, { count: min }))
			.max(256, ({ max }) => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: max })),
		description: yup
			.string()
			.required(i18n.t(Translation.VALIDATION_REQUIRED))
			.trim()
			.max(1000, ({ max }) => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: max })),
		keywords: yup
			.array()
			.of(yup.string().required(i18n.t(Translation.VALIDATION_REQUIRED)))
			.min(1, () => i18n.t(Translation.VALIDATION_REQUIRED))
			.required(i18n.t(Translation.VALIDATION_REQUIRED)),
		status: yup.string<TestQuestionStatus>().required(i18n.t(Translation.VALIDATION_REQUIRED)),
		rate: yup
			.number()
			.transform((value) => (Number.isNaN(value) ? null : value))
			.required()
			.min(1, i18n.t(Translation.VALIDATION_MIN_VALUE, { min: 1 }))
			.max(5, i18n.t(Translation.VALIDATION_MAX_VALUE, { max: 5 })),
		complexity: yup
			.number()
			.transform((value) => (Number.isNaN(value) ? null : value))
			.required()
			.min(1, i18n.t(Translation.VALIDATION_MIN_VALUE, { min: 1 }))
			.max(10, i18n.t(Translation.VALIDATION_MAX_VALUE, { max: 10 })),
		variants: yup
			.mixed<Record<string, string>>()
			.required(i18n.t(Translation.VALIDATION_REQUIRED))
			.test('variants-min', i18n.t(Translation.VALIDATION_MIN_ARRAY, { min: 2 }), (value) => {
				return Object.keys(value ?? {}).length >= 2;
			})
			.test('variants-max', i18n.t(Translation.VALIDATION_MAX_VALUE, { max: 6 }), (value) => {
				return Object.keys(value ?? {}).length <= 6;
			})
			.test('variants-keys', i18n.t(Translation.VALIDATION_REQUIRED), (value) => {
				return Object.keys(value ?? {}).every((key) =>
					variantKeys.includes(key as (typeof variantKeys)[number]),
				);
			})
			.test('variants-values', i18n.t(Translation.VALIDATION_REQUIRED), (value) => {
				return Object.values(value ?? {}).every(
					(text) => typeof text === 'string' && text.trim().length > 0,
				);
			}),
		successVariants: yup
			.array(yup.string().required())
			.min(1, i18n.t(Translation.VALIDATION_MIN_ARRAY, { min: 1 }))
			.required(i18n.t(Translation.VALIDATION_REQUIRED))
			.test('success-variants-exist', i18n.t(Translation.VALIDATION_REQUIRED), function (value) {
				const variants = this.parent.variants as Record<string, string> | undefined;

				return (value ?? []).every(
					(key) =>
						variantKeys.includes(key as (typeof variantKeys)[number]) &&
						Boolean(variants?.[key]?.trim()),
				);
			}),
		specializations: yup
			.array(yup.number().required())
			.min(1, i18n.t(Translation.VALIDATION_MIN_ARRAY, { min: 1 }))
			.required(i18n.t(Translation.VALIDATION_REQUIRED)),
		skills: yup
			.array(yup.number().required())
			.min(1, i18n.t(Translation.VALIDATION_MIN_ARRAY, { min: 1 }))
			.required(i18n.t(Translation.VALIDATION_REQUIRED)),
	});
