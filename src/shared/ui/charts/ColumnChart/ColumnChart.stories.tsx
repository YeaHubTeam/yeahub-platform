import { Meta, StoryObj } from '@storybook/react-webpack5';

import { ColumnChart } from './ColumnChart';
import { ColumnChartSkeleton } from './ColumnChart.skeleton';

const meta = {
	title: 'shared/charts/ColumnChart',
	component: ColumnChart,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component:
					'ColumnChart displays progress as a vertical fill bar. Supports values from 0 to 100. Includes a skeleton for loading state.',
			},
		},
	},
} satisfies Meta<typeof ColumnChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		progress: {
			value: 100,
		},
	},
	parameters: {
		docs: {
			description: {
				story: 'Initial state of the progress bar. Progress value is 100%.',
			},
		},
	},
};

export const Skeleton: StoryObj<typeof ColumnChartSkeleton> = {
	parameters: {
		docs: {
			description: {
				story: 'ColumnChartSkeleton displays a placeholder while ColumnChart data is loading.',
			},
		},
	},
	render: () => <ColumnChartSkeleton />,
};
