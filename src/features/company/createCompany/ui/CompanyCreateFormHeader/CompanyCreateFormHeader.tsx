import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { useModal } from '@/shared/libs';
import { BackButton } from '@/shared/ui/BackButton';
import { BlockerDialog } from '@/shared/ui/BlockerDialogModal';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';

import { useCreateCompanyMutation } from '../../api/createCompanyApi';
import {
	CreateCompanyBodyRequest,
	CreateCompanyFormValues,
} from '../../model/types/companyCreateTypes';

import styles from './CompanyCreateFormHeader.module.css';

export const CompanyCreateFormHeader = () => {
	const [createCompanyMutation, { isLoading }] = useCreateCompanyMutation();
	const {
		handleSubmit,
		reset,
		formState: { isDirty },
	} = useFormContext<CreateCompanyFormValues>();
	const { isOpen, onOpen, onClose } = useModal();
	const { t } = useTranslation(i18Namespace.translation);

	const onCreateCompany = async (data: CreateCompanyFormValues) => {
		const body: CreateCompanyBodyRequest = {
			title: data.title,
			description: data.description || undefined,
			companyImage: data.companyImage || undefined,
			imageSrc: data.imageSrc || undefined,
		};

		await createCompanyMutation(body);
	};

	const onConfirmReset = () => {
		reset();
		onClose();
	};

	return (
		<>
			<Flex align="center" gap="8" justify="between">
				<BackButton />
				<Flex gap="12">
					{isDirty && (
						<Button
							type="button"
							className={styles['cancel-button']}
							disabled={isLoading}
							size="large"
							variant="destructive-secondary"
							onClick={onOpen}
						>
							{t(Translation.CANCEL)}
						</Button>
					)}
					<Button size="large" disabled={isLoading} onClick={handleSubmit(onCreateCompany)}>
						{t(Translation.SAVE)}
					</Button>
				</Flex>
			</Flex>

			{isOpen && (
				<BlockerDialog
					isOpen={isOpen}
					onClose={onClose}
					onOk={onConfirmReset}
					onCancel={onClose}
					message={Translation.MODAL_CANCEL_CHANGES}
				/>
			)}
		</>
	);
};
