import { TestQuestion, TestQuestionStatus } from '@/entities/testQuestion';
export interface CreateTestQuestionBodyRequest {
	title: string;
	description: string;
	keywords: string[];
	status: TestQuestionStatus;
	rate: number;
	complexity: number;
	variants: Record<string, string>;
	successVariants: string[];
	specializations: number[];
	skills: number[];
}
export type CreateTestQuestionResponse = TestQuestion;
export type CreateTestQuestionError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'auth.roles.admin_or_author_required'
	| 'test_question.test_question.invalid_reference'
	| 'test_question.specialization.not_found'
	| 'test_question.skill.not_found'
	| 'test_question.test_question.title.conflict';
