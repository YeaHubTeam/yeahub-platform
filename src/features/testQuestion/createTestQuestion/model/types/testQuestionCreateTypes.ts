import { CreateOrEditTestQuestionFormValues, TestQuestion } from '@/entities/testQuestion';

export type CreateTestQuestionFormValues = Omit<CreateOrEditTestQuestionFormValues, 'id'>;

export type CreateTestQuestionBodyRequest = CreateTestQuestionFormValues;
export type CreateTestQuestionResponse = TestQuestion;

export type CreateTestQuestionError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'auth.roles.admin_or_author_required'
	| 'test_question.test_question.invalid_reference'
	| 'test_question.specialization.not_found'
	| 'test_question.skill.not_found'
	| 'test_question.test_question.title.conflict';
