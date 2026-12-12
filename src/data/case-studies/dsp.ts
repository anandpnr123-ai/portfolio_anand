import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/dsp.webp';
import thematic from '../../assets/case/dsp/thematic.webp';
import survey from '../../assets/case/dsp/survey.webp';
import empathy from '../../assets/case/dsp/empathy.webp';
import personas from '../../assets/case/dsp/personas.webp';
import journey from '../../assets/case/dsp/journey.webp';
import ia from '../../assets/case/dsp/ia.webp';
import flows from '../../assets/case/dsp/flows.webp';
import sketches from '../../assets/case/dsp/sketches.webp';
import wfDashboard from '../../assets/case/dsp/wf-dashboard.webp';
import wfCampaign from '../../assets/case/dsp/wf-campaign.webp';
import wfCreate from '../../assets/case/dsp/wf-create.webp';

export const dsp: CaseStudy = {
	slug: 'dsp',
	eyebrow: 'Case study · Ad platform',
	title: 'An AI-driven ad platform for indie mobile game developers.',
	summary:
		'A self-serve DSP (demand-side platform) concept that lets indie developers and small marketers launch and optimise ad campaigns without getting lost in jargon and raw data.',
	heroImage: { src: hero, alt: 'Campaign dashboard shown on a tablet' },
	heroTone: '#e5eaf1',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Concept project · in progress' },
		{ label: 'Industry', value: 'Gaming · Marketing' },
		{ label: 'Year', value: '2025' },
	],
	tldr: {
		problem:
			'Indie developers find ad platforms overwhelming, and marketers juggling many games lack clear, actionable insights.',
		solution:
			'A guided campaign setup plus a dashboard that explains performance in plain language and suggests next steps with AI.',
		outcome:
			'Research, personas, flows and wireframes for a desktop-first platform; high-fidelity design and testing are in progress.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The problem' },
		{
			type: 'text',
			label: 'Context',
			title: 'Advertising is how small games grow, but the tools are built for experts.',
			body: [
				'Mobile game developers use demand-side platforms (DSPs) to buy ads that drive installs. They set goals, budgets and targeting, and the platform automates delivery.',
				'For indie developers with small budgets and little marketing experience, and for marketers running several campaigns at once, success depends on a simple setup, clear insights and a good return on ad spend.',
			],
		},
		{
			type: 'quote',
			text: 'Indie developers feel overwhelmed by complex tools, while marketers need efficient, data-rich systems. There is a need for a self-serve DSP that offers simplicity for newcomers, depth for professionals and AI support to guide decisions.',
			by: 'Problem statement',
		},

		{ type: 'chapter', number: '02', title: 'Research' },
		{
			type: 'chips',
			label: 'Approach',
			title: 'Learning a new industry from scratch.',
			body: 'I started with little background in ad tech, so I studied how DSPs work through videos, articles and developer forums, then ran interviews and a survey with real users.',
			items: ['5 user interviews', 'Online survey', 'Forum mining', 'Thematic analysis', 'Competitor benchmarking'],
		},
		{
			type: 'text',
			label: 'Interviews',
			title: 'Five people, five countries.',
			body: [
				'I interviewed an indie developer, a UA manager, a freelance consultant, a hobby developer and a small studio owner from India, Germany, the UK, Thailand and Egypt. Coding their answers revealed three main themes.',
			],
		},
		{ type: 'image', src: thematic, alt: 'Thematic analysis sticky notes with three themes', caption: 'Three themes: lack of confidence in setup, difficulty reading analytics, and a need for actionable insights', tone: 'light', narrow: true },
		{
			type: 'cards',
			label: 'Survey',
			title: 'The numbers behind the problem.',
			columns: 3,
			items: [
				{ title: '60%', body: 'lack confidence when using DSPs.' },
				{ title: '66%', body: 'find dashboards overwhelming and confusing.' },
				{ title: '93%', body: 'say plain-language explanations would help a lot.' },
				{ title: '73%', body: 'find it hard to identify the right metrics.' },
				{ title: '53%', body: 'rely on outside help to set up campaigns.' },
				{ title: '86%', body: 'use a desktop to manage campaigns.' },
			],
		},
		{ type: 'image', src: survey, alt: 'Survey result charts', tone: 'light' },

		{ type: 'chapter', number: '03', title: 'Who it’s for' },
		{
			type: 'text',
			label: 'Users',
			title: 'Two people, two very different needs.',
			body: [
				'Allen is a self-taught indie developer who wants to promote his game without wasting a small budget. Maya is a marketer running campaigns for 3–4 games who needs performance clarity fast.',
			],
		},
		{ type: 'image', src: empathy, alt: 'Empathy maps for the indie developer and the small-team marketer', tone: 'light' },
		{ type: 'image', src: personas, alt: 'User personas Allen and Maya', tone: 'light' },
		{ type: 'image', src: journey, alt: 'User journey maps for Allen and Maya', caption: 'Journey maps: from discovering the platform to monitoring and adjusting campaigns', tone: 'light' },

		{ type: 'chapter', number: '04', title: 'Goals' },
		{
			type: 'cards',
			columns: 2,
			numbered: true,
			items: [
				{ title: 'Campaign creation', body: 'Create and launch a campaign quickly. Target: 80% finish setup without outside help.' },
				{ title: 'Performance monitoring', body: 'See ROAS, CTR and retention at a glance. Target: metrics read correctly 85% of the time.' },
				{ title: 'Optimisation', body: 'Adjust budget, targeting or creatives on a live campaign in under 2 clicks.' },
				{ title: 'AI support', body: 'Alerts and recommendations that lead to measurable uplift in key KPIs.' },
			],
		},

		{ type: 'chapter', number: '05', title: 'Structure and flows' },
		{ type: 'image', src: ia, alt: 'Information architecture of the platform', caption: 'Information architecture', tone: 'light' },
		{ type: 'image', src: flows, alt: 'User flow and task flows', caption: 'User flow, plus task flows for creating a campaign, editing a live one and generating reports', tone: 'light' },
		{
			type: 'text',
			label: 'Early ideas',
			title: 'Exploring beyond the usual dashboard.',
			body: [
				'Two out-of-the-box ideas: a chat-based campaign setup powered by AI, and a dashboard that feels closer to a game than a spreadsheet of metrics.',
			],
		},
		{ type: 'image', src: sketches, alt: 'Paper sketches of early concepts', tone: 'light' },

		{ type: 'chapter', number: '06', title: 'Wireframes' },
		{
			type: 'text',
			label: 'Daily dashboard',
			title: 'A summary first, details on demand.',
			body: ['Four key metrics come with a plain-language summary and an AI suggestion each, so Allen and Maya don’t have to dig into every number.'],
		},
		{ type: 'image', src: wfDashboard, alt: 'Daily dashboard wireframe', tone: 'light' },
		{ type: 'image', src: wfCampaign, alt: 'Campaign dashboard wireframe', caption: 'Campaign dashboard with quick actions', tone: 'light' },
		{ type: 'image', src: wfCreate, alt: 'Campaign creation wireframe', caption: 'Step-by-step campaign creation, with ready-made templates to start from', tone: 'light' },

		{ type: 'chapter', number: '07', title: 'What’s next' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Design system', body: 'Building the component library for a desktop-first PWA.' },
				{ title: 'High-fidelity prototype', body: 'Turning the wireframes into final screens.' },
				{ title: 'Usability testing', body: 'Testing setup time and metric understanding against the goals above.' },
			],
		},
	],
	pdf: '/pdf/dsp.pdf',
	next: { title: 'Plan less. Shop smarter', href: '/work/sparly' },
};
