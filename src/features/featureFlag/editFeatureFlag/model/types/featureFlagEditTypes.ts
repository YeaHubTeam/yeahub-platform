import type { CreateOrEditFeatureFlagFormValues, FeatureFlagApiItem } from '@/entities/featureFlag';

export type EditFeatureFlagFormValues = Omit<CreateOrEditFeatureFlagFormValues, 'id'>;

export interface EditFeatureFlagBodyRequest {
	id: string;
	body: EditFeatureFlagFormValues;
}

export type EditFeatureFlagResponse = FeatureFlagApiItem;
export type EditFeatureFlagError = string;
