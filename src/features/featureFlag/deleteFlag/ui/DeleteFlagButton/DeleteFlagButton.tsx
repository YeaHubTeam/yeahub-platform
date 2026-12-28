import { DeleteButton } from '@/shared/ui/DeleteButton';

export interface DeleteFlagButtonProps {
	flagId: string;
	isDetailPage?: boolean;
}

export const DeleteFlagButton = ({ isDetailPage = false }: DeleteFlagButtonProps) => {
	//	const [deleteFlagMutation] = ;

	const onDeleteFlag = () => {
		//		deleteFlagMutation(flagId);
	};

	return <DeleteButton onDelete={onDeleteFlag} isDetailPage={isDetailPage} showTooltip={false} />;
};
