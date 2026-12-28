import { createBrowserRouter, Outlet } from 'react-router-dom';

import CareerIcon from '@/shared/assets/icons/career.svg';
import Collection from '@/shared/assets/icons/collection.svg';
import Companies from '@/shared/assets/icons/companies.svg';
import Crown from '@/shared/assets/icons/crown.svg';
import CursorSquare from '@/shared/assets/icons/cursorSquare.svg';
import EducationIcon from '@/shared/assets/icons/education.svg';
import FlagIcon from '@/shared/assets/icons/flag.svg';
import Home from '@/shared/assets/icons/home.svg';
import InterviewIcon from '@/shared/assets/icons/interview.svg';
import TasksIcon from '@/shared/assets/icons/lifeBuoy.svg';
import MainIcon from '@/shared/assets/icons/main.svg';
import AnalyticsIcon from '@/shared/assets/icons/pieChart.svg';
import ProfileIcon from '@/shared/assets/icons/profile.svg';
import QuestionsIcon from '@/shared/assets/icons/questions.svg';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import SkillsIcon from '@/shared/assets/icons/skillsIcon.svg';
import SpecializationIcon from '@/shared/assets/icons/specialization.svg';
import TestQuestionsIcon from '@/shared/assets/icons/testQuestions.svg';
import TopicsIcon from '@/shared/assets/icons/topics.svg';
import User from '@/shared/assets/icons/user.svg';
import VacanciesIcon from '@/shared/assets/icons/vacancies.svg';
import VacancyMarketIcon from '@/shared/assets/icons/vacancyMarket.svg';
import WikiIcon from '@/shared/assets/icons/wiki.svg';
import ResourcesIcon from '@/shared/assets/icons/wikiResources.svg';
import { i18n, ROUTES, Translation } from '@/shared/config';

import { listAdminRoles, RoleName } from '@/entities/auth';

import { MenuItem } from '@/widgets/Sidebar';

import { CollectionCreatePage } from '@/pages/admin/collection/collectionCreate';
import { CollectionPage as AdminCollectionPage } from '@/pages/admin/collection/collectionDetail';
import { CollectionEditPage } from '@/pages/admin/collection/collectionEdit';
import { CollectionsPage as AdminCollectionsPage } from '@/pages/admin/collection/collections';
import { CompaniesPage } from '@/pages/admin/company/companies';
import { CompanyCreatePage } from '@/pages/admin/company/companyCreate';
import { FeatureFlagCreatePage } from '@/pages/admin/featureFlag/featureFlagCreate';
import { FeatureFlagsPage } from '@/pages/admin/featureFlag/featureFlags';
import { MainPage as AdminMainPage } from '@/pages/admin/main';
import { QuestionCreatePage } from '@/pages/admin/question/questionCreate';
import { QuestionCreateMultiplePage } from '@/pages/admin/question/questionCreateMultiple';
import { QuestionPage as AdminQuestionPage } from '@/pages/admin/question/questionDetail';
import { QuestionEditPage } from '@/pages/admin/question/questionEdit';
import { QuestionsTablePage } from '@/pages/admin/question/questions';
import { ResourceCreatePage } from '@/pages/admin/resource/resourceCreate';
import { ResourcesAdminPage } from '@/pages/admin/resource/resources';
import { SkillCreatePage } from '@/pages/admin/skill/skillCreate';
import { SkillDetailPage } from '@/pages/admin/skill/skillDetail';
import { SkillEditPage } from '@/pages/admin/skill/skillEdit';
import { SkillsPage } from '@/pages/admin/skill/skills';
import { SpecializationCreatePage } from '@/pages/admin/specialization/specializationCreate';
import { SpecializationDetailPage } from '@/pages/admin/specialization/specializationDetail';
import { SpecializationEditPage } from '@/pages/admin/specialization/specializationEdit';
import { SpecializationsPage } from '@/pages/admin/specialization/specializations';
import { TaskCreatePage } from '@/pages/admin/task/taskCreate';
import { TaskPage as AdminTaskPage } from '@/pages/admin/task/taskDetail';
import { TaskEditPage } from '@/pages/admin/task/taskEdit';
import { TasksTablePage } from '@/pages/admin/task/tasks';
import { TestQuestionCreatePage } from '@/pages/admin/testQuestion/testQuestionCreate';
import { TestQuestionDetailPage } from '@/pages/admin/testQuestion/testQuestionDetail';
import { TestQuestionEditPage } from '@/pages/admin/testQuestion/testQuestionEdit';
import { TestQuestionsPage } from '@/pages/admin/testQuestion/testQuestions';
import { TopicCreatePage } from '@/pages/admin/topic/topicCreate';
import { TopicsPage } from '@/pages/admin/topic/topics';
import { UserDetailPage } from '@/pages/admin/user/userDetail';
import { UserEditPage } from '@/pages/admin/user/userEdit';
import { UsersTablePage } from '@/pages/admin/user/users';
import { AnalyticsPage } from '@/pages/analytics/analytics';
import { ProgressSpecializationsPage } from '@/pages/analytics/progressSpecializations';
import { ForgotPasswordPage } from '@/pages/auth/forgotPassword';
import { LoginPage } from '@/pages/auth/login';
import { PasswordRecoveryPage } from '@/pages/auth/passwordRecovery';
import { RegistrationPage } from '@/pages/auth/registration';
import { ResumeAnalyzerPage } from '@/pages/career/resumeAnalyzer';
import { VacanciesPage } from '@/pages/career/vacancy/vacancies';
import { VacancyMarketPage } from '@/pages/career/vacancyMarket';
import { Error404Page } from '@/pages/error404';
import { CreateQuizPage } from '@/pages/interview/createQuiz';
import { InterviewPage } from '@/pages/interview/interview';
import { InterviewHistoryPage } from '@/pages/interview/interviewHistory';
import { InterviewMockQuizResultPage } from '@/pages/interview/interviewMockQuizResult';
import { InterviewQuizPage } from '@/pages/interview/interviewQuiz';
import { InterviewQuizResultPage } from '@/pages/interview/interviewQuizResult';
import { InterviewStatisticsPage } from '@/pages/interview/interviewStatistics';
import { MainPage } from '@/pages/interview/main';
import { EditProfilePage } from '@/pages/profile/editProfile';
import { ProfilePage } from '@/pages/profile/profileInfo';
import { SettingsProfilePage } from '@/pages/profile/settings';
import { UserProfilePage } from '@/pages/profile/userProfile';
import { TaskPage } from '@/pages/tasks/task';
import { TasksPage } from '@/pages/tasks/tasks';
import { CollectionPage as InterviewCollectionPage } from '@/pages/wiki/collection/collectionDetail';
import { CollectionsPage as InterviewCollectionsPage } from '@/pages/wiki/collection/collections';
import { QuestionPage as InterviewQuestionPage } from '@/pages/wiki/question/questionDetail';
import { QuestionsPage } from '@/pages/wiki/question/questions';
import { MyResourcesPage } from '@/pages/wiki/resource/myResources';
import { RequestResourceCreatePage } from '@/pages/wiki/resource/requestResourceCreate';
import { RequestInfoPage } from '@/pages/wiki/resource/resourceRequestDetail';
import { ResourcesPage } from '@/pages/wiki/resource/resources';

import { AuthLayout } from '@/app/layouts/AuthLayout';
import { MainLayout } from '@/app/layouts/MainLayout';

import { AuthRoute } from './AuthRoute';
import { InterviewRoute } from './InterviewRoute';
import { UnAuthRoute } from './UnAuthRoute';

import '../../styles/App.css';

export const allRoles: RoleName[] = [
	'guest',
	'candidate',
	'member',
	'admin',
	'HR',
	'candidate-free',
	'candidate-premium',
	'author',
];

const mainLayoutMenuItems: MenuItem[] = [
	{
		type: 'single',
		route: ROUTES.adminRoute,
		title: i18n.t(Translation.SIDEBAR_MENU_ADMIN),
		icon: Crown,
		roles: listAdminRoles,
		isAdmin: true,
	},
	{
		type: 'single',
		route: ROUTES.appRoute,
		title: i18n.t(Translation.SIDEBAR_MENU_MAIN),
		icon: MainIcon,
		roles: allRoles,
	},
	{
		type: 'single',
		route: ROUTES.profile.route,
		title: i18n.t(Translation.PROFILE),
		icon: ProfileIcon,
		roles: allRoles,
	},
	{
		type: 'single',
		route: ROUTES.settings.route,
		title: i18n.t(Translation.HEADER_MENU_SETTINGS),
		icon: SettingsIcon,
		roles: allRoles,
	},
	{
		type: 'category',
		title: i18n.t(Translation.SIDEBAR_MENU_EDUCATION_TITLE),
		icon: EducationIcon,
		elements: [
			{
				route: ROUTES.interview.route,
				title: i18n.t(Translation.SIDEBAR_MENU_EDUCATION_INTERVIEW),
				icon: InterviewIcon,
			},
			{
				route: ROUTES.tasks.route,
				title: i18n.t(Translation.SIDEBAR_MENU_TASKS),
				icon: CursorSquare,
			},
		],
		roles: allRoles,
	},
	{
		type: 'category',
		title: i18n.t(Translation.SIDEBAR_MENU_WIKI_TITLE),
		icon: WikiIcon,
		elements: [
			{
				route: `${ROUTES.wiki.route}/${ROUTES.wiki.resources.route}`,
				title: i18n.t(Translation.SIDEBAR_MENU_WIKI_RESOURCES_TITLE),
				icon: ResourcesIcon,
			},
			{
				route: `${ROUTES.wiki.route}/${ROUTES.wiki.questions.route}`,
				title: i18n.t(Translation.SIDEBAR_MENU_QUESTIONS),
				icon: QuestionsIcon,
			},
			{
				route: `${ROUTES.wiki.route}/${ROUTES.wiki.collections.route}`,
				title: i18n.t(Translation.SIDEBAR_MENU_COLLECTIONS),
				icon: Collection,
			},
		],
		roles: allRoles,
	},
	{
		type: 'category',
		title: i18n.t(Translation.SIDEBAR_MENU_CAREER_TITLE),
		icon: CareerIcon,
		elements: [
			{
				route: `${ROUTES.career.route}/${ROUTES.career.vacancyMarket.route}`,
				title: i18n.t(Translation.SIDEBAR_MENU_VACANCY_MARKET),
				icon: VacancyMarketIcon,
			},
			{
				route: `${ROUTES.career.route}/${ROUTES.career.vacancies.route}`,
				title: i18n.t(Translation.SIDEBAR_MENU_VACANCIES),
				icon: VacanciesIcon,
			},
		],
		roles: allRoles,
	},
	{
		type: 'single',
		route: ROUTES.analytics.route,
		title: i18n.t(Translation.SIDEBAR_MENU_ANALYTICS),
		icon: AnalyticsIcon,
		roles: allRoles,
	},
];

const adminLayoutMenuItems: MenuItem[] = [
	{
		type: 'single',
		route: ROUTES.appRoute,
		title: i18n.t(Translation.SIDEBAR_MENU_PLATFORM),
		icon: CursorSquare,
		roles: listAdminRoles,
		isAdmin: true,
	},
	{
		type: 'single',
		route: ROUTES.adminRoute,
		title: i18n.t(Translation.SIDEBAR_MENU_MAIN),
		icon: Home,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.questions.route,
		title: i18n.t(Translation.SIDEBAR_MENU_QUESTIONS),
		icon: QuestionsIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.specializations.route,
		title: i18n.t(Translation.SIDEBAR_MENU_SPECIALIZATIONS),
		icon: SpecializationIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.skills.route,
		title: i18n.t(Translation.SIDEBAR_MENU_SKILLS),
		icon: SkillsIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.testQuestions.route,
		title: i18n.t(Translation.SIDEBAR_MENU_TEST_QUESTIONS),
		icon: TestQuestionsIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.users.route,
		title: i18n.t(Translation.SIDEBAR_MENU_USERS),
		icon: User,
		roles: ['admin'],
	},
	{
		type: 'single',
		route: ROUTES.admin.collections.route,
		title: i18n.t(Translation.SIDEBAR_MENU_COLLECTIONS),
		icon: Collection,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.companies.route,
		title: i18n.t(Translation.SIDEBAR_MENU_COMPANIES),
		icon: Companies,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.tasks.route,
		title: i18n.t(Translation.SIDEBAR_MENU_TASKS),
		icon: TasksIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.resources.route,
		title: i18n.t(Translation.SIDEBAR_MENU_WIKI_RESOURCES_TITLE),
		icon: ResourcesIcon,
		roles: listAdminRoles,
	},
	{
		type: 'single',
		route: ROUTES.admin.featureFlags.route,
		title: i18n.t(Translation.SIDEBAR_MENU_FEATURE_FLAGS),
		icon: FlagIcon,
		roles: ['admin'],
	},
	{
		type: 'single',
		route: ROUTES.admin.topics.route,
		title: i18n.t(Translation.SIDEBAR_MENU_TOPICS),
		icon: TopicsIcon,
		roles: ['admin', 'author'],
	},
];

export const router = createBrowserRouter([
	{
		path: ROUTES.adminRoute,
		element: (
			<AuthRoute>
				<MainLayout sidebarItems={adminLayoutMenuItems} onlyAdmin />
			</AuthRoute>
		),
		children: [
			{
				index: true,
				element: <AdminMainPage />,
			},
			{
				path: ROUTES.admin.questions.route,
				element: <QuestionsTablePage />,
			},
			{
				path: ROUTES.admin.questions.details.page,
				element: <AdminQuestionPage />,
			},
			{
				path: ROUTES.admin.questions.create.page,
				element: <QuestionCreatePage />,
			},
			{
				path: ROUTES.admin.questions.createMultiple.page,
				element: <QuestionCreateMultiplePage />,
			},
			{
				path: ROUTES.admin.questions.edit.page,
				element: <QuestionEditPage />,
			},
			{
				path: ROUTES.admin.specializations.page,
				element: <SpecializationsPage />,
			},
			{
				path: ROUTES.admin.specializations.edit.page,
				element: <SpecializationEditPage />,
			},
			{
				path: ROUTES.admin.specializations.create.page,
				element: <SpecializationCreatePage />,
			},
			{
				path: ROUTES.admin.specializations.details.page,
				element: <SpecializationDetailPage />,
			},
			{
				path: ROUTES.admin.topics.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <TopicsPage />,
					},
					{
						path: ROUTES.admin.topics.create.route,
						element: <TopicCreatePage />,
					},
				],
			},
			{
				path: ROUTES.admin.resources.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <ResourcesAdminPage />,
					},
					{
						path: ROUTES.admin.resources.create.route,
						element: <ResourceCreatePage />,
					},
				],
			},
			{
				path: ROUTES.admin.skills.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <SkillsPage />,
					},
					{
						path: ROUTES.admin.skills.create.route,
						element: <SkillCreatePage />,
					},
					{
						path: ROUTES.admin.skills.edit.route,
						element: <SkillEditPage />,
					},
					{
						path: ROUTES.admin.skills.details.route,
						element: <SkillDetailPage />,
					},
				],
			},
			{
				path: ROUTES.admin.users.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <UsersTablePage />,
					},
					{
						path: ROUTES.admin.users.detail.route,
						element: <UserDetailPage />,
					},
					{
						path: ROUTES.admin.users.edit.route,
						element: <UserEditPage />,
					},
				],
			},
			{
				path: ROUTES.admin.collections.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <AdminCollectionsPage />,
					},
					{
						path: ROUTES.admin.collections.create.route,
						element: <CollectionCreatePage />,
					},
					{
						path: ROUTES.admin.collections.edit.route,
						element: <CollectionEditPage />,
					},
					{
						path: ROUTES.admin.collections.details.route,
						element: <AdminCollectionPage />,
					},
				],
			},
			{
				path: ROUTES.admin.companies.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <CompaniesPage />,
					},
					{
						path: ROUTES.admin.companies.create.route,
						element: <CompanyCreatePage />,
					},
				],
			},
			{
				path: ROUTES.admin.tasks.route,
				element: <Outlet />,
				children: [
					{
						index: true,
						element: <TasksTablePage />,
					},
					{
						path: ROUTES.admin.tasks.create.route,
						element: <TaskCreatePage />,
					},
					{
						path: ROUTES.admin.tasks.edit.route,
						element: <TaskEditPage />,
					},
					{
						path: ROUTES.admin.tasks.details.route,
						element: <AdminTaskPage />,
					},
				],
			},
			{
				path: ROUTES.admin.featureFlags.route,
				element: <Outlet />,
				children: [
					{ index: true, element: <FeatureFlagsPage /> },
					{ path: ROUTES.admin.featureFlags.create.route, element: <FeatureFlagCreatePage /> },
				],
			},
			{
				path: ROUTES.admin.testQuestions.route,
				element: <TestQuestionsPage />,
			},
			{
				path: ROUTES.admin.testQuestions.create.page,
				element: <TestQuestionCreatePage />,
			},
			{
				path: ROUTES.admin.testQuestions.edit.page,
				element: <TestQuestionEditPage />,
			},
			{
				path: ROUTES.admin.testQuestions.details.page,
				element: <TestQuestionDetailPage />,
			},
			{
				path: '*',
				element: <Error404Page />,
			},
		],
	},
	{
		path: ROUTES.appRoute,
		element: (
			<AuthRoute>
				<MainLayout sidebarItems={mainLayoutMenuItems} />
			</AuthRoute>
		),
		children: [
			{
				index: true,
				element: <MainPage />,
			},
			{
				path: ROUTES.career.route,
				element: <Outlet />,
				handle: {
					crumb: Translation.CRUMBS_CAREER,
				},
				children: [
					{
						path: ROUTES.career.vacancyMarket.route,
						handle: {
							crumb: Translation.CRUMBS_VACANCY_MARKET,
						},
						element: <VacancyMarketPage />,
					},
					{
						path: ROUTES.career.vacancies.route,
						handle: {
							crumb: Translation.CRUMBS_VACANCIES,
						},
						element: <VacanciesPage />,
					},
					{
						path: ROUTES.career['resume-analyzer'].route,
						element: <ResumeAnalyzerPage />,
					},
				],
			},
			{
				path: ROUTES.analytics.route,
				element: <Outlet />,
				handle: {
					crumb: Translation.CRUMBS_ANALYTICS,
				},
				children: [
					{
						index: true,
						element: <AnalyticsPage />,
					},
					{
						path: ROUTES.analytics.progressSpecializations.route,
						element: <ProgressSpecializationsPage />,
					},
				],
			},
			{
				path: ROUTES.profile.route,
				element: <Outlet />,
				handle: {
					crumb: Translation.CRUMBS_PROFILE,
				},
				children: [
					{
						index: true,
						element: <ProfilePage />,
					},
					{
						path: ROUTES.profile.edit.route,
						element: <EditProfilePage />,
						handle: {
							crumb: Translation.CRUMBS_PROFILE_EDITING,
						},
					},
				],
			},
			{
				path: ROUTES.settings.route,
				element: <SettingsProfilePage />,
			},
			{
				path: ROUTES.interview.route,
				element: (
					<InterviewRoute>
						<Outlet />
					</InterviewRoute>
				),
				handle: {
					crumb: Translation.CRUMBS_INTERVIEW,
				},

				children: [
					{
						index: true,
						element: <InterviewPage />,
					},
					{
						path: 'new/result',
						element: <InterviewMockQuizResultPage />,
					},
					{
						path: ROUTES.interview.history.route,
						element: <Outlet />,
						handle: {
							crumb: i18n.t(Translation.CRUMBS_INTERVIEW_HISTORY),
						},
						children: [
							{
								index: true,
								element: <InterviewHistoryPage />,
							},
							{
								path: ROUTES.interview.history.result.route,
								element: <InterviewQuizResultPage />,
								handle: {
									crumb: Translation.CRUMBS_INTERVIEW_RESULT,
								},
							},
						],
					},
					{
						path: ROUTES.interview.statistic.route,
						element: <InterviewStatisticsPage />,
						handle: {
							crumb: Translation.CRUMBS_INTERVIEW_STATISTIC,
						},
					},
					{
						path: ROUTES.interview.quiz.route,
						element: <Outlet />,
						handle: { crumb: Translation.CRUMBS_INTERVIEW_CREATION },
						children: [{ index: true, element: <CreateQuizPage /> }],
					},
					{
						path: ROUTES.interview.new.route,
						element: <InterviewQuizPage />,
						handle: {
							crumb: Translation.CRUMBS_QUIZ,
						},
					},
				],
			},
			{
				path: ROUTES.wiki.route,
				element: <Outlet />,
				handle: {
					crumb: Translation.CRUMBS_WIKI,
				},
				children: [
					{
						path: ROUTES.wiki.resources.route,
						element: <Outlet />,
						handle: {
							crumb: Translation.CRUMBS_RESOURCES,
						},
						children: [
							{
								index: true,
								element: <ResourcesPage />,
							},
							{
								path: ROUTES.wiki.resources.my.route,
								element: <Outlet />,
								handle: {
									crumb: Translation.CRUMBS_RESOURCES_MY,
								},
								children: [
									{
										index: true,
										element: <MyResourcesPage />,
									},
									{
										path: ROUTES.wiki.resources.my.create.route,
										element: <RequestResourceCreatePage />,
										handle: {
											crumb: Translation.CRUMBS_CREATE_REQUEST,
										},
									},
									{
										path: ROUTES.wiki.resources.my.request.route,
										element: <RequestInfoPage />,
										handle: {
											crumb: Translation.CRUMBS_RESOURCES_MY_REQUEST,
										},
									},
								],
							},
						],
					},
					{
						path: ROUTES.wiki.questions.route,
						element: <Outlet />,
						handle: {
							crumb: Translation.CRUMBS_QUESTIONS_LIST,
						},
						children: [
							{
								index: true,
								element: <QuestionsPage />,
							},
							{
								path: ROUTES.wiki.questions.detail.route,
								element: <InterviewQuestionPage />,
								handle: {
									crumb: Translation.CRUMBS_QUESTION_DETAIL,
								},
							},
						],
					},
					{
						path: ROUTES.wiki.collections.route,
						element: <Outlet />,
						handle: {
							crumb: Translation.CRUMBS_COLLECTIONS_LIST,
						},
						children: [
							{
								index: true,
								element: <InterviewCollectionsPage />,
							},
							{
								path: ROUTES.wiki.collections.detail.route,
								element: <InterviewCollectionPage />,
								handle: {
									crumb: Translation.CRUMBS_COLLECTIONS_DETAIL,
								},
							},
						],
					},
				],
			},
			{
				path: ROUTES.tasks.route,
				element: <Outlet />,
				handle: {
					crumb: Translation.CRUMBS_TASKS,
				},
				children: [
					{
						index: true,
						element: <TasksPage />,
					},
					{
						path: ROUTES.tasks.detail.route,
						element: <TaskPage />,
						handle: {
							crumb: Translation.CRUMBS_TASK,
						},
					},
				],
			},
			{
				path: ROUTES.users.route,
				element: <UserProfilePage />,
			},
			{
				path: '*',
				element: <Error404Page />,
			},
		],
	},
	{
		path: ROUTES.auth.route,
		element: (
			<UnAuthRoute>
				<AuthLayout />
			</UnAuthRoute>
		),
		children: [
			{
				path: ROUTES.auth.login.route,
				element: <LoginPage />,
			},
			{
				path: ROUTES.auth.register.route,
				element: <RegistrationPage />,
			},
			{
				path: ROUTES.auth['forgot-password'].route,
				element: <ForgotPasswordPage />,
			},
		],
	},
	{
		path: ROUTES.auth['password-recovery'].page,
		element: <PasswordRecoveryPage />,
	},
]);
