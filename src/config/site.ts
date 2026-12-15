export type SiteLink = {
	href: string;
	label: string;
};

export type SiteConfig = {
	name: string;
	title: string;
	description: string;
	siteUrl: string;
	email: string;
	locale: string;
	authorName: string;
	authorRole: string;
	keywords: string[];
	ogImage: string;
	navLinks: SiteLink[];
	extraPages: SiteLink[];
	legalLinks: SiteLink[];
	socialLinks: SiteLink[];
};

const defaultSiteUrl = 'https://portfolio-anand-olive.vercel.app';
const envSiteUrl = process.env.SITE_URL ?? process.env.PUBLIC_SITE_URL;
const normalizedSiteUrl = (envSiteUrl || defaultSiteUrl).replace(/\/+$/, '');

export const siteConfig: SiteConfig = {
	name: 'Anand',
	title: 'Anand | UI/UX Design Portfolio',
	description:
		'Portfolio of Anand, a UI/UX designer with 5+ years of experience. Selected case studies in product, mobile and web design.',
	// Set SITE_URL or PUBLIC_SITE_URL to keep canonicals, robots.txt, and the sitemap aligned in each environment.
	siteUrl: normalizedSiteUrl,
	email: 'anandpnr123@gmail.com',
	locale: 'en-US',
	authorName: 'Anand',
	authorRole: 'UI/UX Designer',
	keywords: [
		'UI Design',
		'UI UX design portfolio',
		'product designer portfolio',
		'case study portfolio',
	],
	ogImage: '/og-image.svg',
	navLinks: [
		{ href: '/', label: 'Home' },
		{ href: '/work', label: 'Work' },
		{ href: '/about', label: 'About' },
		{ href: '/resume', label: 'Resume' },
	],
	extraPages: [],
	legalLinks: [

	],
	socialLinks: [
		{ href: 'https://www.linkedin.com/in/anand-cv-704134121/', label: 'LinkedIn' },
		{ href: 'https://www.behance.net/anandpnr12625f', label: 'Behance' },
	],
};
