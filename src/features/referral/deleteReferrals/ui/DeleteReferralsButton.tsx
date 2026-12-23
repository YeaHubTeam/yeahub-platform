import { SelectedAdminEntities } from '@/shared/libs';
import { DeleteMultiplyEntitiesButton } from '@/shared/ui/DeleteMultiplyEntitiesButton';

import { deleteMultipleReferralsThunk } from '../model/thunks/deleteMultipleReferralsThunk';

interface DeleteReferralsButtonProps {
	refsToRemove: SelectedAdminEntities<string>;
	onSuccess: () => void;
}

export const DeleteReferralsButton = ({ refsToRemove, onSuccess }: DeleteReferralsButtonProps) => {
	return (
		<DeleteMultiplyEntitiesButton
			toRemove={refsToRemove}
			onDeleteElements={deleteMultipleReferralsThunk}
			onSuccess={onSuccess}
		/>
	);
};
