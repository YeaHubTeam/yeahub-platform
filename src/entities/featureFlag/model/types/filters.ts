import { ClientType } from './featureFlag';

export interface FlagsFilterParams {
	page?: number;
	search?: string;
	roleIds?: number[];
	clientType?: ClientType;
	enabled?: boolean;
}
