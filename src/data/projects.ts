import type { ImageMetadata } from 'astro';
import boardspeakImage from '../assets/images/audioguide3.png';
import bcombsImage from '../assets/images/dsp7.png';
import sparlyimage from '../assets/images/sparly1.png';
import nestaraImage from '../assets/images/villagetreasure3.png';
import pockeyImage from '../assets/images/pockey1.png';
import passImage from '../assets/images/pass.png';
import livlytImage from '../assets/images/livlyt.png';


export type Project = {
	name: string;
	title: string;
	description: string;
	background: 'card1' | 'card2' | 'card3' | 'card4' | 'card5';
	variant: 'desktop' | 'split' | 'mobile' | 'board';
	href: string;
	image: ImageMetadata;
	alt: string;
	imageClass: string;
};

export const workPageSize = 10;

export const projects: Project[] = [

	{
		name: '',
		title: 'Just walk. Listen. Explore',
		description:
			'A smart audioguide for better museum visits.',
		background: 'card1',
		variant: 'board',
		href: '/work/audioguide',
		image: boardspeakImage,
		alt: 'BoardSpeak web app preview showing rewards and community interface',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Less work. Better campaign',
		description:
			'Simplifying gaming campaign management with AI',
		background: 'card2',
		variant: 'split',
		href: '/work/dsp',
		image: bcombsImage,
		alt: 'b.combs CRM preview showing nonprofit workflow screens',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Plan less. Shop smarter',
		description:
			'Making grocery shopping smarter and cheaper',
		background: 'card3',
		variant: 'board',
		href: '/work/sparly',
		image: sparlyimage,
		alt: 'BoardSpeak web app preview showing rewards and community interface',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Find the treasure',
		description:
			'A playful treasure hunting adventure',
		background: 'card4',
		variant: 'mobile',
		href: '/work/villagetreasure',
		image: nestaraImage,
		alt: 'Nestara mobile app preview showing real estate product screens',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Making saving fun for kids',
		description:
			'Helping children learn and manage money',
		background: 'card4',
		variant: 'mobile',
		href: '/work/pockeyapp',
		image: pockeyImage,
		alt: 'Nestara mobile app preview showing real estate product screens',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Your trip, one digital pass',
		description:
			'A virtual pass feature for a travel app that replaces physical tickets with a seamless digital solution',
		background: 'card4',
		variant: 'mobile',
		href: '/pdf/pass.pdf',
		image: passImage,
		alt: 'Nestara mobile app preview showing real estate product screens',
		imageClass: 'project-preview-image',
	},
	{
		name: '',
		title: 'Watch. Share. Discover',
		description:
			'Video straming and sharing app',
		background: 'card4',
		variant: 'mobile',
		href: '/pdf/livlyt.pdf',
		image: livlytImage,
		alt: 'Nestara mobile app preview showing real estate product screens',
		imageClass: 'project-preview-image',
	},
	
];
