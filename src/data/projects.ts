import type { ImageMetadata } from 'astro';
import boardspeakImage from '../assets/images/thumbs/audioguide.webp';
import bcombsImage from '../assets/images/thumbs/dsp.webp';
import sparlyimage from '../assets/images/thumbs/sparly.webp';
import nestaraImage from '../assets/images/thumbs/villagetreasure.webp';
import pockeyImage from '../assets/images/thumbs/pockeyapp.webp';
import passImage from '../assets/images/thumbs/pass.webp';
import livlytImage from '../assets/images/thumbs/livlyt.webp';
import designsystemImage from '../assets/images/thumbs/designsystem.webp';
import videodiscoveryImage from '../assets/images/thumbs/videodiscovery.webp';
import guestinfoImage from '../assets/images/thumbs/guestinfo.webp';
import designtocodeImage from '../assets/images/thumbs/designtocode.webp';
import partnerecosystemImage from '../assets/images/thumbs/partnerecosystem.webp';


export type Project = {
	name: string;
	title: string;
	description: string;
	background: 'card1' | 'card2' | 'card3' | 'card4' | 'card5' | 'card6';
	variant: 'desktop' | 'split' | 'mobile' | 'board';
	href: string;
	image: ImageMetadata;
	alt: string;
	imageClass: string;
	/** Shown in the smaller "Earlier work" section on the Work page. */
	earlier?: boolean;
	/** Use a live, animated thumbnail instead of the static image. */
	live?: 'partnerecosystem' | 'designsystem' | 'designtocode' | 'dsp' | 'videodiscovery';
};

export const workPageSize = 50;

export const projects: Project[] = [
	{
		name: '',
		title: 'Their app. Our travel',
		description:
			'Designing travel discovery entry points inside partner platforms.',
		background: 'card2',
		variant: 'mobile',
		href: '/work/partnerecosystem',
		image: partnerecosystemImage,
		live: 'partnerecosystem',
		alt: 'Three phone screens: travel discovery widgets inside the Etihad, Tawuniya and Emirates NBD apps and websites',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'One foundation. Many brands',
		description:
			'A white-label design system for multiple client brands.',
		background: 'card6',
		variant: 'board',
		href: '/work/designsystem',
		image: designsystemImage,
		alt: 'One room card component switching between four brand modes, each with its own colour, font and corner radius',
		imageClass: 'project-preview-image',
		live: 'designsystem',
	},
	{
		name: '',
		title: 'Design first. Code next',
		description:
			'Bringing AI-generated frontend into the design-to-development handoff.',
		background: 'card2',
		variant: 'desktop',
		href: '/work/designtocode',
		image: designtocodeImage,
		alt: 'A booking screen as a design frame, the same screen as a generated frontend in a browser, and on a phone',
		imageClass: 'project-preview-image',
		live: 'designtocode',
	},
	{
		name: '',
		title: 'Less work. Better campaign',
		description:
			'Simplifying gaming campaign management with AI.',
		background: 'card2',
		variant: 'split',
		live: 'dsp',
		href: '/work/dsp',
		image: bcombsImage,
		alt: 'Questline dashboard widgets for installs, budget, ROAS and retention, changing as the date range and budget view switch',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Watch first. Then book',
		description:
			'Making hotel discovery more engaging through video.',
		background: 'card2',
		variant: 'mobile',
		href: '/work/videodiscovery',
		image: videodiscoveryImage,
		alt: 'A phone looping through the three hotel result views: video-led Top picks, List and Map',
		imageClass: 'project-preview-image',
		live: 'videodiscovery',
	},
	{
		name: '',
		title: 'Just walk. Listen. Explore',
		description:
			'A smart audioguide for better museum visits.',
		background: 'card1',
		variant: 'board',
		href: '/work/audioguide',
		image: boardspeakImage,
		alt: 'Audio guide mobile app screens for a museum visit',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Less typing. Same booking',
		description:
			'Simplifying how guest details are collected in hotel booking.',
		background: 'card3',
		variant: 'mobile',
		href: '/work/guestinfo',
		image: guestinfoImage,
		alt: 'Two phone screens: a guest information pop-up for three guests, and the redesigned booking review page with the guest form inline',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Plan less. Shop smarter',
		description:
			'Making grocery shopping smarter and cheaper.',
		background: 'card3',
		variant: 'board',
		href: '/work/sparly',
		image: sparlyimage,
		alt: 'Sparly grocery shopping app on a phone',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Making saving fun for kids',
		description:
			'Helping children learn to manage money.',
		background: 'card5',
		variant: 'mobile',
		href: '/work/pockeyapp',
		image: pockeyImage,
		alt: 'Pockey kids money app screens',
		imageClass: 'project-preview-image',
		earlier: true,
	},
	{
		name: '',
		title: 'Find the treasure',
		description:
			'A playful treasure-hunting game adventure.',
		background: 'card4',
		variant: 'mobile',
		href: '/work/villagetreasure',
		image: nestaraImage,
		alt: 'Village Treasure game shown on a phone in landscape',
		imageClass: 'project-preview-image',
		earlier: true,
	},
	{
		name: '',
		title: 'Your trip, one digital pass',
		description:
			'Replacing physical travel tickets with one digital pass.',
		background: 'card2',
		variant: 'mobile',
		href: '/pdf/pass.pdf',
		image: passImage,
		alt: 'Digital travel pass screens in a mobile app',
		imageClass: 'project-preview-image',
		earlier: true,
	},
	{
		name: '',
		title: 'Watch. Share. Discover',
		description:
			'A video streaming and sharing app.',
		background: 'card1',
		variant: 'mobile',
		href: '/pdf/livlyt.pdf',
		image: livlytImage,
		alt: 'Livlyt video streaming app screens',
		imageClass: 'project-preview-image',
		earlier: true,
	},
];
