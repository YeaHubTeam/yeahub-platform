import { Translation } from '@/shared/config';
import { DeleteButton } from '@/shared/ui/DeleteButton';

import { useDeleteFeatureFlagMutation } from '../../api/deleteFeatureFlagApi';

interface DeleteFeatureFlagButtonProps {
	featureFlagId: string;
	enabled: boolean;
	isDetailPage?: boolean;
}

export const DeleteFeatureFlagButton = ({
	featureFlagId,
	enabled,
	isDetailPage = false,
}: DeleteFeatureFlagButtonProps) => {
	const [deleteFeatureFlag] = useDeleteFeatureFlagMutation();

	const onDelete = () => {
		deleteFeatureFlag(featureFlagId);
	};

	return (
		<DeleteButton
			onDelete={onDelete}
			isDetailPage={isDetailPage}
			disabled={enabled}
			tooltipTitle={Translation.TOOLTIP_FEATURE_FLAG_DELETE_DISABLED}
			modalMessage={Translation.MODAL_DELETE_FEATURE_FLAG_CONFIRMATION}
		/>
	);
};
