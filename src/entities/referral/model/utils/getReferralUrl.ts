export const getReferralUrl = (refCode?: string) => {
	const domain = process.env.NODE_ENV === 'production' ? 'yeahub' : 'yeatwork';
	const base = `https://app.${domain}.ru?ref_id=`;
	return refCode ? `${base}${refCode}` : base;
};
