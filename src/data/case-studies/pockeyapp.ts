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
		'A pocket money app that teaches children to save, set goals and understand spending through playful visuals and gamified screens.',
	heroImage: { src: hero, alt: 'Pockey app screens' },
	heroTone: '#ece8f3',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Design assignment' },
		{ label: 'Focus', value: 'Visual and interface design' },
		{ label: 'Audience', value: 'Kids 8–12 · parents' },
	],
	tldr: {
		problem: 'Money concepts are abstract for kids, and most finance apps are built for adults.',
		solution: 'A colourful app with savings goals, rewards and bite-sized lessons that turn saving into a game.',
		outcome: 'A complete visual design: structure, user flow, wireframes, style guide and high-fidelity screens.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The brief' },
		{
			type: 'text',
			label: 'Context',
			title: 'A fast-paced design assignment.',
			body: [
				'Pockey started as an interview assignment. The goal was visually appealing screens with a strong UI design sense, so this case study focuses on visual and interface design rather than in-depth research.',
				'The app targets children aged 8 to 12 who are starting to learn about money. Parents are secondary users who add money and follow progress.',
			],
		},
		{ type: 'image', src: features, alt: 'Key features: goal setting, transaction tracking, fun insights, educational content, rewards', caption: 'Five key features', tone: 'none' },

		{ type: 'chapter', number: '02', title: 'Structure and flow' },
		{
			type: 'cards',
			columns: 2,
			items: [
				{ title: 'Home', body: 'Balance, active goals and lessons at a glance.' },
				{ title: 'My goals', body: 'Create, view and track savings goals.' },
				{ title: 'Activities', body: 'A simple timeline of spending and rewards.' },
				{ title: 'Account', body: 'Profile, savings achievements and personalisation.' },
			],
		},
		{ type: 'image', src: structure, alt: 'App structure diagram', tone: 'none' },
		{ type: 'image', src: flow, alt: 'Seven-step user flow', caption: 'User flow: from the home screen to goals, lessons and rewards', tone: 'none' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Layout before colour.',
			body: ['Wireframes mapped the layout and navigation before moving into the visual design.'],
		},
		{ type: 'image', src: wireframes, alt: 'Wireframes of the main screens', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Visual design' },
		{
			type: 'text',
			label: 'Moodboard',
			title: 'Playful, bright and friendly.',
			body: ['I gathered references for colour, illustration and type that feel fun for kids without looking childish to parents.'],
		},
		{ type: 'image', src: moodboard, alt: 'Moodboard of colours, illustrations and type', tone: 'none' },
		{ type: 'image', src: style, alt: 'Style guide: colours, typography and icons', caption: 'Style guide', tone: 'none' },
		{ type: 'image', src: visual, alt: 'Annotated home screen', caption: 'Home screen: balance, goals, quick goal creation, activity and lessons', tone: 'none' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: goals, alt: 'Add new goal and goal achieved screens', caption: 'Setting a goal and earning a reward' },
				{ src: notify, alt: 'Lock screen notification with a spending insight', caption: 'Fun insights as gentle notifications' },
			],
		},

		{ type: 'chapter', number: '04', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Design for two users', body: 'The interface speaks to kids through play, while staying clear and trustworthy for parents.' },
				{ title: 'Rewards drive habits', body: 'Goals, progress bars and small wins make saving feel like a game.' },
				{ title: 'Next steps', body: 'Test with children and parents, and build out the parent controls.' },
			],
		},
	],
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@22c86c986ded6779128ee2791a0dcfc0c95e7509/public/pdf/pockeyapp.pdf',
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
