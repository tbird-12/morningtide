export const env = {
	get RESEND_API_KEY() {
		return process.env.RESEND_API_KEY;
	},
	get CONTACT_TO_EMAIL() {
		return process.env.CONTACT_TO_EMAIL;
	},
};
