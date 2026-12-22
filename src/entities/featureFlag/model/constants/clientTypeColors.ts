import { StatusChipVariant } from '@/shared/ui/StatusChip';

import { ClientType } from '../types/featureFlag';

export const clientTypeColors: Record<ClientType, StatusChipVariant> = {
	WEB: 'green',
	IOS: 'purple',
	ANDROID: 'purple',
};
