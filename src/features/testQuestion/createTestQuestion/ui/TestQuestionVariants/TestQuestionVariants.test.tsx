import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import { FormProvider, useForm } from 'react-hook-form';
import { I18nextProvider } from 'react-i18next';

import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';

import { TestQuestionVariants } from './TestQuestionVariants';

const VariantsForm = () => {
	const methods = useForm<CreateTestQuestionFormValues>({
		defaultValues: {
			variants: { a: '', b: '' },
			successVariants: [],
		},
	});

	return (
		<FormProvider {...methods}>
			<TestQuestionVariants />
		</FormProvider>
	);
};

const renderVariants = async () => {
	const i18n = createInstance();
	await i18n.init({
		lng: 'ru',
		resources: {
			ru: {
				testQuestions: {
					variants: {
						title: 'Варианты ответа',
						optionTitle: 'Вариант ответа {{number}}',
						placeholder: 'Введите вариант ответа',
						correct: 'Правильный ответ',
						add: 'Добавить вариант ответа',
						remove: 'Удалить вариант ответа {{number}}',
					},
				},
			},
		},
	});

	return render(
		<I18nextProvider i18n={i18n}>
			<VariantsForm />
		</I18nextProvider>,
	);
};

describe('TestQuestionVariants', () => {
	test('shows both delete buttons without letting the user remove a required option', async () => {
		await renderVariants();

		expect(screen.getByRole('region', { name: 'Варианты ответа' })).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: 'Вариант ответа 1' })).toHaveAttribute(
			'placeholder',
			'Введите вариант ответа',
		);
		expect(screen.getByRole('button', { name: 'Удалить вариант ответа 1' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Удалить вариант ответа 2' })).toBeDisabled();
	});

	test('removes the answer and its correct mark, then allows reusing the option', async () => {
		const user = userEvent.setup();
		await renderVariants();

		const addButton = screen.getByRole('button', { name: 'Добавить вариант ответа' });
		await user.click(addButton);
		await user.type(screen.getByRole('textbox', { name: 'Вариант ответа 3' }), 'Париж');
		await user.click(screen.getAllByRole('checkbox', { name: 'Правильный ответ' })[2]);
		expect(screen.getAllByRole('checkbox', { name: 'Правильный ответ' })[2]).toBeChecked();

		await user.click(screen.getByRole('button', { name: 'Удалить вариант ответа 3' }));
		expect(screen.getAllByRole('textbox')).toHaveLength(2);
		expect(screen.getByRole('button', { name: 'Удалить вариант ответа 2' })).toBeDisabled();

		await user.click(addButton);
		expect(screen.getByRole('textbox', { name: 'Вариант ответа 3' })).toHaveValue('');
		expect(screen.getAllByRole('checkbox', { name: 'Правильный ответ' })[2]).not.toBeChecked();
	});

	test('does not offer to add a seventh option', async () => {
		const user = userEvent.setup();
		await renderVariants();

		const addButton = screen.getByRole('button', { name: 'Добавить вариант ответа' });
		for (let i = 0; i < 4; i++) {
			await user.click(addButton);
		}

		expect(screen.getAllByRole('textbox')).toHaveLength(6);
		expect(addButton).not.toBeInTheDocument();
	});
});
