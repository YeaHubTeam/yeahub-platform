import { Response } from '@/shared/libs';
import { Author } from '@/shared/ui/AuthorInfo';

import { Skill } from '@/entities/skill/@x/question';
import { Specialization } from '@/entities/specialization/@x/question';
import { Topic } from '@/entities/topic/@x/question';

export type QuestionStatus = 'public' | 'draft';

export interface Question {
	id: number;
	title: string;
	description: string;
	code?: string | null;
	imageSrc?: string | null;
	keywords: string[];
	longAnswer: string;
	shortAnswer: string;
	status: QuestionStatus;
	rate: number;
	complexity: number;
	createdAt: string;
	updatedAt: string;
	createdBy: Author;
	updatedBy: Author | null;
	questionSpecializations: Specialization[];
	questionSkills: Skill[];
	questionTopics?: Topic[];
	checksCount?: number;
	isFavorite?: boolean;
	isLearned?: boolean;
	profileId?: string;
	disabled?: boolean;
}

export interface GeneratedQuestionDto {
	title: string;
	description: string;
	code: string | null;
	imageSrc: string | null;
	keywords: string[];
	shortAnswer: string;
	longAnswer: string;
	status: QuestionStatus;
	rate: number;
	complexity: number;
	specializations: number[];
	skills: number[];
	topics: number[];
	createdById: string;
	updatedById: string;
}

export type PublicQuestion = Omit<
	Question,
	'isLearned' | 'profileId' | 'checksCount' | 'isFavorite'
>;

export type CreateOrEditQuestionFormValues = Pick<
	Question,
	| 'id'
	| 'title'
	| 'description'
	| 'code'
	| 'imageSrc'
	| 'keywords'
	| 'longAnswer'
	| 'shortAnswer'
	| 'status'
	| 'rate'
	| 'complexity'
> & {
	specializations: number[];
	skills: number[];
	topics?: number[];
};

type skillFilterMode = 'ALL' | 'ANY';

export interface GetQuestionsListParamsRequest {
	page?: number;
	limit?: number;
	title?: string;
	titleOrDescription?: string;
	skills?: number[];
	complexity?: number[];
	collection?: number;
	rate?: number[];
	keywords?: string[];
	skillFilterMode?: skillFilterMode;
	specializationId?: number | number[];
	order?: string;
	orderBy?: string;
	random?: boolean;
	profileId?: string;
	areFavorites?: boolean;
	authorId?: string;
	topics?: number[];
}

export type GetQuestionsListResponse = Response<Question[]>;

export type GetQuestionByIdParamsRequest = {
	questionId?: string;
	profileId: string;
};
export type GetQuestionByIdResponse = Question;

export interface GetQuestionsForLearnParamsRequest extends Omit<
	GetQuestionsListParamsRequest,
	'order' | 'orderBy' | 'random'
> {
	profileId: string;
	isLearned?: boolean;
	areFavorites?: boolean;
}
export type GetQuestionsForLearnResponse = Response<Question[]>;

export type GetPublicQuestionByIdResponse = PublicQuestion;

export type GetPublicQuestionByIdParamsRequest = {
	questionId?: string;
};

export type SkillQuestion = {
	skill: string;
	count: number;
};

export interface GetQuestionsBySpecializationCountResponse {
	total: number;
	skillsQuestions: SkillQuestion[];
}

export type GetQuestionKeywordsResponse = Response<string[]>;

export interface GetQuestionKeywordsParamsRequest {
	page?: number;
	limit?: number;
	title?: string;
}

export interface ProgressByCategoriesData {
	category: string;
	value: number;
}
export interface GetLearnedQuestionsBySkillStatRequest {
	page?: number;
	limit?: number;
	specializationId?: number;
	skillId?: number;
}

export type GetLearnedQuestionsBySkillStatResponse = Response<
	GetLearnedQuestionsBySkillStatItemFull[]
>;

interface SpecializationForStat extends Specialization {
	ownerId: string;
	archivedAt: string;
	skillIds: number[];
}
interface GetLearnedQuestionsBySkillStatItemFull {
	id: number;
	skill: Omit<Skill, 'specializations' | 'createdBy'>;
	specialization: SpecializationForStat;
	total: number;
	learnedPercentage: number;
	calculatedAt: string;
	rowNumber: number;
}
