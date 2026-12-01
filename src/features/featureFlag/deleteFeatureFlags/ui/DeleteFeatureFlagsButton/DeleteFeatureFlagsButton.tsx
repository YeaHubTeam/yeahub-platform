import type { SelectedAdminEntities } from '@/shared/libs';
import { DeleteMultiplyEntitiesButton } from '@/shared/ui/DeleteMultiplyEntitiesButton';

import { deleteMultipleFeatureFlagsThunk } from '../../model/thunks/deleteMultipleFeatureFlagsThunk';

interface DeleteFeatureFlagsButtonProps {
	featureFlagsToRemove: SelectedAdminEntities<string>;
	onSuccess?: () => void;
}

export const DeleteFeatureFlagsButton = ({
	featureFlagsToRemove,
	onSuccess,
}: DeleteFeatureFlagsButtonProps) => {
	return (
		<DeleteMultiplyEntitiesButton
			toRemove={featureFlagsToRemove}
			onDeleteElements={deleteMultipleFeatureFlagsThunk}
			onSuccess={onSuccess}
		/>
	);
};
