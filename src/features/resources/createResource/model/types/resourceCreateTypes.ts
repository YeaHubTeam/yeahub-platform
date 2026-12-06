import { CreateOrEditOrViewResourceFormValues, Resource } from '@/entities/resource';

export type CreateResourceFormValues = Omit<
	CreateOrEditOrViewResourceFormValues,
	'id' | 'iconBase64'
> & {
	iconBase64: string | null;
};

export type CreateResourceBodyRequest = CreateResourceFormValues;
export type CreateResourceResponse = Resource;
