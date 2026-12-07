import { Avatar } from '@/shared/ui/Avatar';

import styles from './AvatarWithProgress.module.css';

interface AvatarWithProgressProps {
	avatar: string;
	size: number;
	progress: number;
}

export const AvatarWithProgress = ({ avatar, size, progress }: AvatarWithProgressProps) => {
	const strokeWidth = 4;
	const gap = 3;

	const svgSize = size + (strokeWidth + gap) * 2;
	const center = svgSize / 2;
	const radius = center - strokeWidth / 2;

	const percent = Math.min(100, Math.max(0, progress));

	const circumference = 2 * Math.PI * radius;
	const progressOffset = circumference * (1 - percent / 100);

	return (
		<div className={styles.wrapper}>
			<Avatar image={avatar} size={size} borderRadius={size / 2} />

			<svg
				className={styles.progress}
				width={svgSize}
				height={svgSize}
				viewBox={`0 0 ${svgSize} ${svgSize}`}
				aria-hidden="true"
			>
				<circle
					cx={center}
					cy={center}
					r={radius}
					stroke="#E8DFFB"
					strokeWidth={strokeWidth}
					fill="none"
				/>

				{percent > 0 && (
					<circle
						cx={center}
						cy={center}
						r={radius}
						stroke="#6A0DFF"
						strokeWidth={strokeWidth}
						fill="none"
						strokeLinecap="round"
						strokeDasharray={circumference}
						strokeDashoffset={progressOffset}
						transform={`rotate(-90 ${center} ${center})`}
					/>
				)}
			</svg>
		</div>
	);
};
