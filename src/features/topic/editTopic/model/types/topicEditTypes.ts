import { Topic } from '@/entities/topic';

export interface EditTopicFormValues {
	title: string;
	description: string;
	skillId: number;
}

export type EditTopicBodyRequest = EditTopicFormValues;

export type EditTopicResponse = Topic;

export interface EditTopicRequest {
	topicId: number;
	body: EditTopicBodyRequest;
}

export type EditTopicError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'auth.roles.admin_or_author_required'
	| 'auth.roles.author_can_change_only_own'
	| 'topic.topic.title.conflict'
	| 'topic.topic.not_found';
