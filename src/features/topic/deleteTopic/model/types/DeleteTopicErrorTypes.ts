export type DeleteTopicError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'auth.roles.author_can_change_only_own'
	| 'topic.topic.not_found'
	| 'topic.question.constraint.foreign_key_violation'
	| 'topic.topic.constraint.foreign_key_violation';
