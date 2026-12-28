import * as yup from 'yup';

import { i18n, Translation } from '@/shared/config';

import { ResourceTypeCode } from '@/entities/resource';

import { ResourceEditFormValues } from '../../model/types/resourceEditTypes';

const requiredMessage = () => i18n.t(Translation.VALIDATION_REQUIRED);

export const EditResourceSchema: yup.ObjectSchema<ResourceEditFormValues> = yup.object().shape({
	id: yup.string().required(requiredMessage),
	name: yup
		.string()
		.required(requiredMessage)
		.min(20, ({ min }) => i18n.t(Translation.VALIDATION_LENGTH_MIN, { count: min }))
		.max(256, ({ max }) => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: max })),
	description: yup
		.string()
		.required(requiredMessage)
		.max(1000, ({ max }) => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: max })),
	iconBase64: yup.string().nullable().defined().default(null),
	specializations: yup
		.array()
		.of(yup.number().required(requiredMessage))
		.min(1, requiredMessage)
		.required(requiredMessage),
	skills: yup
		.array()
		.of(yup.number().required(requiredMessage))
		.min(1, requiredMessage)
		.required(requiredMessage),
	type: yup.string<ResourceTypeCode>().required(requiredMessage),
	keywords: yup
		.array()
		.of(yup.string().required(requiredMessage))
		.min(1, requiredMessage)
		.required(requiredMessage),
	url: yup
		.string()
		.required(requiredMessage)
		.min(10, ({ min }) => i18n.t(Translation.VALIDATION_LENGTH_MIN, { count: min }))
		.max(256, ({ max }) => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: max })),
});
