import { CreateOrEditOrViewResourceFormValues } from '@/entities/resource';
import { Resource } from '@/entities/resource';

export type ResourceEditFormValues = Omit<CreateOrEditOrViewResourceFormValues, 'iconBase64'> & {
	iconBase64: string | null;
};

export type EditResourceBodyRequest = ResourceEditFormValues;
export type EditResourceResponse = Resource;
