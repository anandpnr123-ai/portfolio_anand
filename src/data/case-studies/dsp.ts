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
import uiOverview from '../../assets/case/dsp/ui-overview.webp';
import uiCampaign from '../../assets/case/dsp/ui-campaign.webp';
import uiCreate from '../../assets/case/dsp/ui-create.webp';
import uiTemplates from '../../assets/case/dsp/ui-templates.webp';

export const dsp: CaseStudy = {
	slug: 'dsp',
	eyebrow: 'Case study · Ad platform',
	title: 'An AI-driven ad platform for indie mobile game developers.',
	summary:
		'A self-serve DSP (demand-side platform) concept that lets indie developers and small marketers launch and optimise ad campaigns without getting lost in jargon and raw data.',
	heroImage: { src: hero, alt: 'Campaign dashboard with an AI insight card' },
	heroTone: '#e5eaf1',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Concept project' },
		{ label: 'Industry', value: 'Gaming · Marketing' },
		{ label: 'Year', value: '2025' },
	],
	tldr: {
		problem:
			'Indie developers find ad platforms overwhelming, and marketers juggling many games lack clear, actionable insights.',
		solution:
			'A guided campaign setup plus a dashboard that explains performance in plain language and suggests next steps with AI.',
		outcome:
			'A complete desktop-first concept, from research, personas and flows to high-fidelity screens and a working interactive demo.',
	},
	blocks: [
		{ type: 'links', label: 'Interactive demo', title: 'Explore the platform yourself before reading.', items: [{ label: 'Open the interactive demo', href: '/demo/dsp/' }] },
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
		{ type: 'links', label: 'From wireframe to working', title: 'These wireframes became the screens in the demo.', items: [{ label: 'Open the interactive demo', href: '/demo/dsp/' }] },

		{ type: 'chapter', number: '07', title: 'Final design' },
		{
			type: 'text',
			label: 'Visual direction',
			title: 'Calm by default, playful where it counts.',
			body: [
				'The interface stays quiet: white cards on a soft grey canvas, one violet accent for actions and AI, and a single colour per metric (installs, retention, ROAS and spend) that carries through every chart.',
				'A touch of play comes from the game artwork and colour, a nod to the early “game, not spreadsheet” idea, without getting in the way of the numbers.',
			],
		},
		{ type: 'links', label: 'Interactive demo', title: 'Every screen below is clickable, with fictional data that adds up.', items: [{ label: 'Open the interactive demo', href: '/demo/dsp/' }, { label: 'Start with the overview', href: '/demo/dsp/#/overview' }] },
		{
			type: 'text',
			label: 'Overview',
			title: 'The daily dashboard reads like a short briefing.',
			body: [
				'A one-line summary opens the page. Each key metric shows its value, a plain-language headline and an AI suggestion with a one-click action, so Allen knows what changed and what to do next without reading a chart.',
				'Budget utilisation, alerts for creative fatigue or budget opportunities, and an “Ask Quest AI” box sit alongside, for the questions the summary doesn’t answer.',
			],
		},
		{ type: 'image', src: uiOverview, alt: 'Overview dashboard with a plain-language summary, four key metrics with AI suggestions, budget utilisation, alerts, top campaigns, audience and creative performance', caption: 'Overview: a plain-language summary first, details on demand', tone: 'none' },
		{ type: 'links', label: 'Try it', title: 'Switch the date range, ask Quest AI a question or fix the fatigue alert.', items: [{ label: 'Try the overview', href: '/demo/dsp/#/overview' }] },
		{
			type: 'text',
			label: 'Campaign',
			title: 'Fix a live campaign in under two clicks.',
			body: [
				'Quick actions (increase budget, edit targeting, swap creative, duplicate) sit right under the campaign name. An AI summary explains how the campaign is doing against its goal and offers one suggestion to apply.',
				'Every metric card ends with a recommendation, and creatives that are losing steam are flagged before they waste budget.',
			],
		},
		{ type: 'image', src: uiCampaign, alt: 'Campaign dashboard with quick actions, an AI summary banner, metric cards with recommendations, creative performance, budget pacing and audience breakdown', caption: 'Campaign dashboard with quick actions and AI recommendations', tone: 'none' },
		{ type: 'links', label: 'Try it', title: 'Change the budget, pause the campaign or apply the AI suggestion.', items: [{ label: 'Try the campaign dashboard', href: '/demo/dsp/#/campaign/glb' }, { label: 'See all campaigns', href: '/demo/dsp/#/campaigns' }] },
		{
			type: 'text',
			label: 'Create',
			title: 'Guided setup that explains itself.',
			body: [
				'Campaign creation is split into three steps with a progress rail. Each field uses plain wording, and inline AI hints explain the suggested defaults, such as the age range that drove past installs or a typical daily budget.',
				'An estimate panel updates as you go, showing likely installs, cost per install and how strong the setup is, so first-time advertisers can launch with confidence.',
			],
		},
		{ type: 'image', src: uiCreate, alt: 'Create campaign form with objective cards, audience targeting, budget and duration, inline AI hints and an estimated results panel', caption: 'Step 1 of campaign creation, with live estimates', tone: 'none' },
		{ type: 'image', src: uiTemplates, alt: 'Template drawer listing Global Launch, Regional Boost, Retention Rescue, ROAS Maximiser and Soft Launch Test', caption: 'Templates give newcomers a proven starting point they can edit', tone: 'none' },
		{ type: 'links', label: 'Try it', title: 'Set up a campaign from scratch or from a template, and launch it.', items: [{ label: 'Create a campaign', href: '/demo/dsp/#/create' }, { label: 'Browse templates', href: '/demo/dsp/#/templates' }] },

		{ type: 'chapter', number: '08', title: 'Takeaways' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Explain, don’t just show', body: 'Pairing every number with a plain-language sentence turned the dashboard from data into decisions.' },
				{ title: 'AI as a co-pilot', body: 'Suggestions are always visible, explained and one click away, but the user stays in control of every change.' },
				{ title: 'Next: test it', body: 'Usability testing would measure setup time and metric understanding against the goals set in chapter 04.' },
			],
		},
	],
	pdf: '/pdf/dsp.pdf',
	next: { title: 'Plan less. Shop smarter', href: '/work/sparly' },
};
