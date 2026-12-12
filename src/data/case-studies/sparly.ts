import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/sparly.webp';
import priceTable from '../../assets/case/sparly/price-table.webp';
import priceResult from '../../assets/case/sparly/price-result.webp';
import mascot from '../../assets/case/sparly/mascot.webp';
import brand from '../../assets/case/sparly/brand.webp';
import ad1 from '../../assets/case/sparly/ad-1.webp';
import ad2 from '../../assets/case/sparly/ad-2.webp';
import ad3 from '../../assets/case/sparly/ad-3.webp';
import ad4 from '../../assets/case/sparly/ad-4.webp';
import ad5 from '../../assets/case/sparly/ad-5.webp';
import journey from '../../assets/case/sparly/journey.webp';
import ia from '../../assets/case/sparly/ia.webp';
import wf1 from '../../assets/case/sparly/wf-1.webp';
import wf2 from '../../assets/case/sparly/wf-2.webp';
import wf3 from '../../assets/case/sparly/wf-3.webp';
import style from '../../assets/case/sparly/style.webp';
import components from '../../assets/case/sparly/components.webp';
import home from '../../assets/case/sparly/home.webp';
import flow from '../../assets/case/sparly/flow.webp';

export const sparly: CaseStudy = {
	slug: 'sparly',
	eyebrow: 'Case study · Sparly',
	title: 'Sparly: a smart grocery planner that finds you the cheapest basket.',
	summary:
		'A startup concept built by a team of ten. Add your shopping list and Sparly compares nearby supermarkets, ongoing offers and distance, then plans the cheapest or fastest route.',
	heroImage: { src: hero, alt: 'Sparly grocery app on a phone' },
	heroTone: '#e8f0dd',
	facts: [
		{ label: 'Role', value: 'UX/UI Lead' },
		{ label: 'Type', value: 'Startup project · MA UX Design' },
		{ label: 'Team', value: '10 people, 5 departments' },
		{ label: 'Market', value: 'Hamburg, Germany' },
	],
	tldr: {
		problem:
			'Every supermarket has different deals, but shoppers rarely know them and end up paying more than they need to.',
		solution:
			'An app that turns a grocery list into the best store combination and route, based on live offers and location.',
		outcome:
			'Research showed savings of up to 41%. We delivered a brand, marketing plan and a high-fidelity prototype.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The problem' },
		{
			type: 'text',
			label: 'Context',
			title: 'The same basket costs very different amounts.',
			body: [
				'Supermarkets each run their own deals and discounts, but shoppers are usually unaware of them. People buy without knowing they could get the same items cheaper elsewhere.',
				'As a team we voted on ideas and chose a smart cart planner: a tool that does the comparing for you.',
			],
		},

		{ type: 'chapter', number: '02', title: 'Research' },
		{
			type: 'chips',
			label: 'Approach',
			title: 'Testing the idea with real prices and real shoppers.',
			body: 'We checked whether the savings were real, whether store data could be trusted, and how people actually decide where to shop.',
			items: ['Price data study', 'Reliability check', 'User interviews', 'Market research', 'Competitor analysis'],
		},
		{
			type: 'text',
			label: 'Price study',
			title: 'Up to 41% cheaper with the right stores.',
			body: [
				'We compared the same branded and regular items across Penny, Edeka, Aldi, Rewe, Lidl and Kaufland in store. Picking the right shops for each item could save shoppers up to about 41%.',
			],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: priceTable, alt: 'Price comparison table across six supermarkets', caption: 'In-store price comparison' },
				{ src: priceResult, alt: 'Total cost comparison for one store versus split shopping', caption: 'One store vs. split shopping' },
			],
		},
		{
			type: 'cards',
			label: 'Interviews',
			title: 'What shoppers told us.',
			intro: 'We interviewed working professionals, international students and working mothers.',
			columns: 3,
			items: [
				{ title: 'Convenience beats small savings', body: 'People won’t change stores or routines to save a few cents.' },
				{ title: 'Time and distance matter', body: 'Effort, travel and mental load weigh heavily on where people shop.' },
				{ title: 'Too many apps', body: 'Juggling multiple store apps and flyers feels confusing and tiring.' },
				{ title: 'Offers must find them', body: 'Deals work when people notice them on things they already buy.' },
				{ title: 'No compromise on quality', body: 'Health, quality and preferences come before discounts.' },
				{ title: 'Data needs checking', body: 'Store websites don’t always update prices in real time.' },
			],
		},
		{
			type: 'quote',
			text: 'The opportunity: savings are real, but only if comparing stores takes no effort at all.',
			by: 'Key insight',
		},

		{ type: 'chapter', number: '03', title: 'Leading the UX' },
		{
			type: 'text',
			label: 'My role',
			title: 'Running the UX/UI department.',
			body: [
				'As UX/UI lead, I defined the scope, split the work across the team and set the timeline. I then led the competitor analysis, the information architecture and the high-fidelity UI.',
			],
		},
		{ type: 'image', src: journey, alt: 'User journey maps for three personas', caption: 'Journey maps for our three personas', tone: 'light', narrow: true },
		{ type: 'image', src: ia, alt: 'Information architecture of the Sparly app', caption: 'Information architecture', tone: 'light' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Three teams, one flow.',
			body: [
				'I split the team into three groups, each turning one part of the architecture into wireframes: onboarding and home, the checklist, and the recommendations with the route map.',
			],
		},
		{ type: 'image', src: wf1, alt: 'Wireframes for onboarding and home', tone: 'light' },
		{ type: 'image', src: wf2, alt: 'Wireframes for the checklist', tone: 'light' },
		{ type: 'image', src: wf3, alt: 'Wireframes for recommendations and route map', tone: 'light' },

		{ type: 'chapter', number: '04', title: 'Final design' },
		{
			type: 'text',
			label: 'Core flow',
			title: 'From list to route in one tap.',
			body: [
				'Users build a checklist, then tap “Get recommendation”. Sparly analyses nearby stores, offers and location, and suggests options such as the cheapest basket or the fastest route, showing which items to buy where.',
			],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: home, alt: 'Annotated home screen', caption: 'Home: offers, search and a quick “Create new checklist”' },
				{ src: flow, alt: 'Get recommendation flow screens', caption: 'The “Get recommendation” flow' },
			],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: style, alt: 'Product style guide with typography and colours', caption: 'Product style guide' },
				{ src: components, alt: 'Component library', caption: 'Component library' },
			],
		},

		{ type: 'chapter', number: '05', title: 'Brand and launch' },
		{
			type: 'text',
			label: 'Brand',
			title: 'A friendly basket that has your back.',
			body: [
				'The name comes from the German “sparen” (to save). Instead of loud discount branding, the basket mascot makes saving feel calm and supportive.',
			],
		},
		{ type: 'image', src: mascot, alt: 'Sparly basket mascot', tone: 'light', narrow: true },
		{ type: 'image', src: brand, alt: 'Sparly logo, colours and typography', tone: 'light' },
		{
			type: 'text',
			label: 'Launch',
			title: '“No savings, no payment.”',
			body: [
				'The plan: a pilot in Hamburg where people submit a grocery list and only pay if Sparly finds a cheaper combination, backed by street and campus activations, social content and referral rewards.',
			],
		},
		{
			type: 'gallery',
			columns: 3,
			items: [
				{ src: ad1, alt: 'Ad: we saved 12 euros in 3 minutes' },
				{ src: ad3, alt: 'Ad: save up to 41 percent on groceries' },
				{ src: ad2, alt: 'Ad: Sparly haul' },
			],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: ad4, alt: 'No savings, no payment challenge ads' },
				{ src: ad5, alt: 'Referral and birthday campaign visuals' },
			],
		},

		{ type: 'chapter', number: '06', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Leading a big team', body: 'Clear scope, task owners and small groups kept ten people moving fast on a short timeline.' },
				{ title: 'Evidence first', body: 'Real price data turned “you might save” into a concrete 41%, which shaped both the product and the pitch.' },
				{ title: 'Next steps', body: 'Live retailer data, usability testing of the recommendation flow, and the Hamburg pilot.' },
			],
		},
	],
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@19001b2275a2f67c839295686688e69178df580b/public/pdf/sparly.pdf',
	next: { title: 'Find the treasure', href: '/work/villagetreasure' },
};
