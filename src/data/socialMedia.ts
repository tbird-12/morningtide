/**
 * Social Media: Standardized social media accounts and contact information
 */

export interface SocialLink {
	href: string;
	platform: 'linkedin' | 'facebook';
	ariaLabel: string;
}

export interface ContactInfo {
	email: string;
	phone: string;
	phoneDisplay: string;
}

export interface LogoConfig {
	alt: string;
}

export const socialMedia: SocialLink[] = [
	{
		href: 'https://www.linkedin.com/company/morningtide-consulting-collective',
		platform: 'linkedin',
		ariaLabel: 'Connect with Morningtide Consulting on LinkedIn',
	},
	{
		href: 'https://facebook.com/people/Morningtide-Consulting-and-Collective/61588504391741/',
		platform: 'facebook',
		ariaLabel: 'Follow Morningtide Consulting on Facebook',
	},
];

export const contactInfo: ContactInfo = {
	email: 'info@morningtidecc.com',
	phone: '+16067662809',
	phoneDisplay: '+1 (606) 766-2809',
};

export const logoConfig: LogoConfig = {
	alt: 'Morningtide Consulting and Collective Logo',
};
