import { SelectedAdminEntities } from '@/shared/libs';

export interface FeatureFlagsTablePageState {
	page: number;
	selectedFlags?: SelectedAdminEntities<string>;
	search?: string;
}
