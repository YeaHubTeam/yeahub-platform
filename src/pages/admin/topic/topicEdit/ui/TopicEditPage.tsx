import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import { i18Namespace, ROUTES, Topics } from '@/shared/config';

import { useGetTopicByIdQuery } from '@/entities/topic';

import { TopicEditForm } from '@/features/topic/editTopic';

import { EditAccessGuard } from '@/widgets/EditAccessGuard';
import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

import { TopicEditPageSkeleton } from './TopicEditPage.skeleton';

const TopicEditPage = () => {
	const { t } = useTranslation(i18Namespace.topic);
	const { topicId } = useParams<{ topicId: string }>();

	const { data: topic, isLoading, isError, refetch } = useGetTopicByIdQuery({ topicId: topicId! });

	const stubs: PageWrapperStubs = {
		error: {
			onClick: refetch,
		},
	};

	const content = topic ? (
		<EditAccessGuard
			authorId={topic.createdBy?.id}
			redirectTo={ROUTES.admin.topics.page}
			titleStub={t(Topics.STUB_EDIT_ACCESS_TITLE)}
			subtitleStub={t(Topics.STUB_EDIT_ACCESS_SUBTITLE)}
			buttonTextStub={t(Topics.STUB_EDIT_ACCESS_SUBMIT)}
		>
			<TopicEditForm topic={topic} />
		</EditAccessGuard>
	) : null;

	return (
		<PageWrapper
			isLoading={isLoading}
			skeleton={<TopicEditPageSkeleton />}
			hasError={isError}
			hasData={!!topic}
			roles={['admin', 'author']}
			stubs={stubs}
			content={content}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default TopicEditPage;
