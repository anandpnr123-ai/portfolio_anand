import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/case/dsp/hero.webp';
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
import uiOverview from '../../assets/case/dsp/ui-overview.webp';
import uiCampaign from '../../assets/case/dsp/ui-campaign.webp';
import uiCreate from '../../assets/case/dsp/ui-create.webp';
import uiTemplates from '../../assets/case/dsp/ui-templates.webp';

export const dsp: CaseStudy = {
	slug: 'dsp',
	eyebrow: 'Case study · Ad platform',
	title: 'An AI-driven ad platform for indie mobile game developers.',
	summary:
		'I designed a concept for a self-serve ad platform, also called a DSP (demand-side platform). It helps indie developers and small marketers run ad campaigns without getting lost in jargon and raw data.',
	heroImage: { src: hero, alt: 'Questline overview dashboard with a plain-language summary, AI suggestions, budget, alerts and campaign performance' },
	heroTone: '#e5eaf1',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Independent case study' },
		{ label: 'Industry', value: 'Gaming · Marketing' },
		{ label: 'Year', value: '2025' },
	],
	tldr: {
		problem:
			'Indie developers find ad platforms too much to handle. And marketers who run many games don’t get clear insights they can act on.',
		solution:
			'I designed a guided campaign setup, and a dashboard that explains the numbers in plain language and uses AI to suggest what to do next.',
		outcome:
			'I took it all the way, from research, personas and flows to final screens and a working demo you can click through.',
	},
	blocks: [
		{ type: 'links', label: 'Interactive demo', title: 'Explore the platform yourself before reading.', items: [{ label: 'Explore the demo', href: '/demo/dsp/' }] },
		{ type: 'chapter', number: '01', title: 'The problem' },
		{
			type: 'text',
			label: 'Context',
			title: 'Advertising is how small games grow, but the tools are built for experts.',
			body: [
				'If you make a mobile game, you need ads to get people to install it. Developers buy these ads through a DSP. They set a goal, a budget and an audience, and the platform does the rest.',
				'But think of an indie developer with a small budget and not much marketing experience. Or a marketer running several campaigns at once. They need an easy setup, clear insights and a good return on what they spend.',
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
			body: 'I knew very little about ad tech when I started. So I first learned how DSPs work from videos, articles and developer forums. Then I ran interviews and a survey with real users.',
			items: ['5 user interviews', 'Online survey', 'Forum mining', 'Thematic analysis', 'Competitor benchmarking'],
		},
		{
			type: 'text',
			label: 'Interviews',
			title: 'Five people, five countries.',
			body: [
				'I spoke to an indie developer, a UA manager, a freelance consultant, a hobby developer and a small studio owner. They were from India, Germany, the UK, Thailand and Egypt. When I grouped their answers, three themes kept coming up.',
			],
		},
		{ type: 'image', src: thematic, alt: 'Thematic analysis sticky notes with three themes', caption: 'The three themes: they’re not confident during setup, they find analytics hard to read, and they want insights they can act on', tone: 'light', narrow: true },
		{
			type: 'cards',
			label: 'Survey',
			title: 'The numbers behind the problem.',
			columns: 3,
			items: [
				{ title: '60%', body: 'don’t feel confident using DSPs.' },
				{ title: '66%', body: 'find dashboards confusing and too much to take in.' },
				{ title: '93%', body: 'say simple explanations would help them a lot.' },
				{ title: '73%', body: 'find it hard to know which metrics matter.' },
				{ title: '53%', body: 'need outside help to set up a campaign.' },
				{ title: '86%', body: 'manage their campaigns on a desktop.' },
			],
		},
		{ type: 'image', src: survey, alt: 'Survey result charts', tone: 'light' },

		{ type: 'chapter', number: '03', title: 'Who it’s for' },
		{
			type: 'text',
			label: 'Users',
			title: 'Two people, two very different needs.',
			body: [
				'Allen is a self-taught indie developer. He wants to promote his game without wasting his small budget. Maya is a marketer who runs campaigns for 3–4 games, and she needs to know quickly how they’re doing.',
			],
		},
		{ type: 'image', src: empathy, alt: 'Empathy maps for the indie developer and the small-team marketer', tone: 'light' },
		{ type: 'image', src: personas, alt: 'User personas Allen and Maya', tone: 'light' },
		{ type: 'image', src: journey, alt: 'User journey maps for Allen and Maya', caption: 'Their journeys, from finding the platform to checking and adjusting a campaign', tone: 'light' },

		{ type: 'chapter', number: '04', title: 'Goals' },
		{
			type: 'cards',
			columns: 2,
			numbered: true,
			items: [
				{ title: 'Campaign creation', body: 'People should be able to create and launch a campaign quickly. My target: 80% finish the setup without outside help.' },
				{ title: 'Performance monitoring', body: 'ROAS, CTR and retention should be clear at a glance. My target: people read the metrics correctly 85% of the time.' },
				{ title: 'Optimisation', body: 'Changing the budget, targeting or creatives on a live campaign should take under 2 clicks.' },
				{ title: 'AI support', body: 'Alerts and suggestions should lead to a real improvement in the key numbers.' },
			],
		},

		{ type: 'chapter', number: '05', title: 'Structure and flows' },
		{ type: 'image', src: ia, alt: 'Information architecture of the platform', caption: 'Information architecture', tone: 'light' },
		{ type: 'image', src: flows, alt: 'User flow and task flows', caption: 'The user flow, plus task flows for creating a campaign, editing a live one and making reports', tone: 'light' },
		{
			type: 'text',
			label: 'Early ideas',
			title: 'Exploring beyond the usual dashboard.',
			body: [
				'Before settling on a layout, I played with two different ideas. One was setting up a campaign by chatting with AI. The other was a dashboard that feels more like a game than a spreadsheet.',
			],
		},
		{ type: 'image', src: sketches, alt: 'Paper sketches of early concepts', tone: 'light' },

		{ type: 'chapter', number: '06', title: 'Wireframes' },
		{
			type: 'text',
			label: 'Daily dashboard',
			title: 'A summary first, details on demand.',
			body: ['I kept only four key metrics at the top. Each one has a simple summary and an AI suggestion, so Allen and Maya don’t have to dig through every number.'],
		},
		{ type: 'image', src: wfDashboard, alt: 'Daily dashboard wireframe', tone: 'light' },
		{ type: 'image', src: wfCampaign, alt: 'Campaign dashboard wireframe', caption: 'Campaign dashboard with quick actions', tone: 'light' },
		{ type: 'image', src: wfCreate, alt: 'Campaign creation wireframe', caption: 'Creating a campaign step by step, with ready-made templates to start from', tone: 'light' },

		{ type: 'chapter', number: '07', title: 'Final design', band: true },
		{
			type: 'text',
			label: 'Visual direction',
			title: 'Calm by default, playful where it counts.',
			body: [
				'I wanted the interface to feel calm. So I used white cards on a soft grey background and one violet accent for actions and AI. Each metric (installs, retention, ROAS and spend) has its own colour, and it stays the same in every chart.',
				'The playful part comes from the game artwork and colours. It’s a small nod to my early “game, not spreadsheet” idea, but it doesn’t get in the way of the numbers.',
			],
		},
		{
			type: 'text',
			label: 'Overview',
			title: 'The daily dashboard reads like a short briefing.',
			body: [
				'The page opens with a one-line summary. Each metric shows its value, a simple headline and an AI suggestion you can apply in one click. So Allen knows what changed and what to do next, without reading a chart.',
				'Next to that, I placed the budget, alerts for tired creatives or budget opportunities, and an “Ask Quest AI” box for anything the summary doesn’t answer.',
			],
		},
		{ type: 'image', src: uiOverview, alt: 'Overview dashboard with a plain-language summary, four key metrics with AI suggestions, budget utilisation, alerts, top campaigns, audience and creative performance', caption: 'Overview: a simple summary first, details when you need them', tone: 'none' },
		{
			type: 'text',
			label: 'Campaign',
			title: 'Fix a live campaign in under two clicks.',
			body: [
				'I put the quick actions (increase budget, edit targeting, swap creative, duplicate) right under the campaign name. An AI summary tells you how the campaign is doing against its goal, and gives one suggestion you can apply.',
				'Every metric card ends with a suggestion. If a creative is losing steam, you see a warning before it wastes your budget.',
			],
		},
		{ type: 'image', src: uiCampaign, alt: 'Campaign dashboard with quick actions, an AI summary banner, metric cards with recommendations, creative performance, budget pacing and audience breakdown', caption: 'Campaign dashboard with quick actions and AI recommendations', tone: 'none' },
		{
			type: 'text',
			label: 'Create',
			title: 'Guided setup that explains itself.',
			body: [
				'I split the setup into three steps, with a progress bar on the side. Every field uses simple words, and small AI hints explain why a value is suggested. For example, the age range that brought installs before, or a typical daily budget.',
				'As you fill it in, a panel shows the likely installs, the cost per install and how strong your setup is. I wanted first-time advertisers to feel confident before they press launch.',
			],
		},
		{ type: 'image', src: uiCreate, alt: 'Create campaign form with objective cards, audience targeting, budget and duration, inline AI hints and an estimated results panel', caption: 'Step 1 of creating a campaign, with live estimates', tone: 'none' },
		{ type: 'image', src: uiTemplates, alt: 'Template drawer listing Global Launch, Regional Boost, Retention Rescue, ROAS Maximiser and Soft Launch Test', caption: 'Templates give beginners a starting point they can edit', tone: 'none' },

		{ type: 'chapter', number: '08', title: 'Takeaways' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Explain, don’t just show', body: 'Once I put a simple sentence next to every number, the dashboard started helping people decide, not just look at data.' },
				{ title: 'AI as a co-pilot', body: 'The AI suggestions are always visible, explained and one click away. But the user is always in control.' },
				{ title: 'Next: test it', body: 'I’d like to run usability tests next, and check the setup time and how well people understand the metrics against my goals in chapter 04.' },
			],
		},
	],
	demo: {
		href: '/demo/dsp/',
		title: 'See Questline in action.',
		body: 'You can click through every screen in this case study. Change the date range, ask Quest AI a question, fix an alert or launch a campaign. The data is fictional, but it all adds up.',
		from: '07',
	},
	pdf: '/pdf/dsp.pdf',
	next: { title: 'Plan less. Shop smarter', href: '/work/sparly' },
};
