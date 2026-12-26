import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/pockeyapp.webp';
import features from '../../assets/case/pockey/features.webp';
import structure from '../../assets/case/pockey/structure.webp';
import flow from '../../assets/case/pockey/flow.webp';
import wireframes from '../../assets/case/pockey/wireframes.webp';
import moodboard from '../../assets/case/pockey/moodboard.webp';
import style from '../../assets/case/pockey/style.webp';
import visual from '../../assets/case/pockey/visual.webp';
import goals from '../../assets/case/pockey/goals.webp';
import notify from '../../assets/case/pockey/notify.webp';

export const pockeyapp: CaseStudy = {
	slug: 'pockeyapp',
	eyebrow: 'Case study · Pockey',
	title: 'Pockey: making money management fun for kids.',
	summary:
		'I designed a pocket money app that helps children save, set goals and understand spending, with playful visuals and screens that feel like a game.',
	heroImage: { src: hero, alt: 'Pockey app screens' },
	heroTone: '#ece8f3',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Independent case study' },
		{ label: 'Focus', value: 'Visual and interface design' },
		{ label: 'Audience', value: 'Kids 8–12 · parents' },
	],
	tldr: {
		problem: 'Money is hard for kids to picture, and most finance apps are made for adults.',
		solution: 'I designed a colourful app with savings goals, rewards and short lessons, so saving feels like a game.',
		outcome: 'I designed the full visual side: structure, user flow, wireframes, style guide and final screens.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The brief' },
		{
			type: 'text',
			label: 'Context',
			title: 'A fast-paced design project.',
			body: [
				'This is an independent case study that I did in a short time. I wanted to focus on making screens that look good, with a strong sense of UI. So you’ll see more visual and interface design here than deep research.',
				'The app is for children aged 8 to 12 who are just starting to learn about money. Parents use it too, to add money and follow their child’s progress.',
			],
		},
		{ type: 'image', src: features, alt: 'Key features: goal setting, transaction tracking, fun insights, educational content, rewards', caption: 'Five key features', tone: 'none' },

		{ type: 'chapter', number: '02', title: 'Structure and flow' },
		{
			type: 'cards',
			columns: 2,
			items: [
				{ title: 'Home', body: 'See your balance, goals and lessons at a glance.' },
				{ title: 'My goals', body: 'Create a savings goal and follow it.' },
				{ title: 'Activities', body: 'A simple list of what you spent and earned.' },
				{ title: 'Account', body: 'Your profile, your savings achievements and your personal settings.' },
			],
		},
		{ type: 'image', src: structure, alt: 'App structure diagram', tone: 'none' },
		{ type: 'image', src: flow, alt: 'Seven-step user flow', caption: 'The user flow, from the home screen to goals, lessons and rewards', tone: 'none' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Layout before colour.',
			body: ['I worked out the layout and navigation in wireframes first, before moving to the visual design.'],
		},
		{ type: 'image', src: wireframes, alt: 'Wireframes of the main screens', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Visual design' },
		{
			type: 'text',
			label: 'Moodboard',
			title: 'Playful, bright and friendly.',
			body: ['I collected references for colour, illustration and type. I wanted it to feel fun for kids, but not childish to their parents.'],
		},
		{ type: 'image', src: moodboard, alt: 'Moodboard of colours, illustrations and type', tone: 'none' },
		{ type: 'image', src: style, alt: 'Style guide: colours, typography and icons', caption: 'Style guide', tone: 'none' },
		{ type: 'image', src: visual, alt: 'Annotated home screen', caption: 'Home screen: balance, goals, quick goal creation, activity and lessons', tone: 'none' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: goals, alt: 'Add new goal and goal achieved screens', caption: 'Setting a goal and earning a reward' },
				{ src: notify, alt: 'Lock screen notification with a spending insight', caption: 'Fun insights, sent as gentle notifications' },
			],
		},

		{ type: 'chapter', number: '04', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Design for two users', body: 'I had to think about both. It should be playful for kids, but still clear and trustworthy for parents.' },
				{ title: 'Rewards drive habits', body: 'Goals, progress bars and small wins make saving feel like a game.' },
				{ title: 'Next steps', body: 'I’d like to test it with children and parents, and design more of the parent controls.' },
			],
		},
	],
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@22c86c986ded6779128ee2791a0dcfc0c95e7509/public/pdf/pockeyapp.pdf',
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
