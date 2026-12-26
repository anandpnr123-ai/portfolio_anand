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
		'This was a startup project by a team of ten, and I led the UX/UI. You add your shopping list, and Sparly compares nearby supermarkets, offers and distance. Then it plans the cheapest or fastest route for you.',
	heroImage: { src: hero, alt: 'Sparly grocery app on a phone' },
	heroTone: '#e8f0dd',
	facts: [
		{ label: 'Role', value: 'UX/UI Lead' },
		{ label: 'Type', value: 'Academic startup project · MA UX Design' },
		{ label: 'Team', value: '10 people, 5 departments' },
		{ label: 'Market', value: 'Hamburg, Germany' },
	],
	tldr: {
		problem:
			'Every supermarket has different deals. Most of us don’t know about them, so we end up paying more than we need to.',
		solution:
			'We designed an app that takes your grocery list and finds the best stores and route, based on live offers and where you are.',
		outcome:
			'Our price study showed you could save up to 41%. We delivered the brand, a marketing plan and a high-fidelity prototype.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The problem' },
		{
			type: 'text',
			label: 'Context',
			title: 'The same basket costs very different amounts.',
			body: [
				'Every supermarket runs its own deals, but most shoppers don’t notice them. They buy things without knowing the same items are cheaper somewhere else.',
				'We had a few ideas as a team, and we voted. We chose a smart cart planner: a tool that does the comparing for you.',
			],
		},

		{ type: 'chapter', number: '02', title: 'Research' },
		{
			type: 'chips',
			label: 'Approach',
			title: 'Testing the idea with real prices and real shoppers.',
			body: 'Before designing anything, we wanted to check a few things. Are the savings real? Can we trust the store data? And how do people actually decide where to shop?',
			items: ['Price data study', 'Reliability check', 'User interviews', 'Market research', 'Competitor analysis'],
		},
		{
			type: 'text',
			label: 'Price study',
			title: 'Up to 41% cheaper with the right stores.',
			body: [
				'We went to Penny, Edeka, Aldi, Rewe, Lidl and Kaufland, and compared the prices of the same items, both branded and regular. If you pick the right shop for each item, you could save up to about 41%.',
			],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: priceTable, alt: 'Price comparison table across six supermarkets', caption: 'The prices we compared in store' },
				{ src: priceResult, alt: 'Total cost comparison for one store versus split shopping', caption: 'One store vs. split shopping' },
			],
		},
		{
			type: 'cards',
			label: 'Interviews',
			title: 'What shoppers told us.',
			intro: 'We spoke to working professionals, international students and working mothers.',
			columns: 3,
			items: [
				{ title: 'Convenience beats small savings', body: 'People won’t change their store or routine just to save a few cents.' },
				{ title: 'Time and distance matter', body: 'The effort, the travel and the planning all affect where people shop.' },
				{ title: 'Too many apps', body: 'Using many store apps and flyers is confusing and tiring.' },
				{ title: 'Offers must find them', body: 'A deal works when people see it on something they already buy.' },
				{ title: 'No compromise on quality', body: 'Health, quality and personal taste come before discounts.' },
				{ title: 'Data needs checking', body: 'Store websites don’t always show the latest prices.' },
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
				'I led the UX/UI team. I decided the scope, divided the work and set the timeline. I also led the competitor analysis, the information architecture and the final UI.',
			],
		},
		{ type: 'image', src: journey, alt: 'User journey maps for three personas', caption: 'Journey maps for our three personas', tone: 'light', narrow: true },
		{ type: 'image', src: ia, alt: 'Information architecture of the Sparly app', caption: 'Information architecture', tone: 'light' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Three teams, one flow.',
			body: [
				'I split the team into three groups, and each group took one part of the flow: onboarding and home, the checklist, and the recommendations with the route map.',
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
				'You make your list and tap “Get recommendation”. Sparly checks the nearby stores, the offers and your location. Then it gives you options, like the cheapest basket or the fastest route, and tells you what to buy where.',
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
				'The name comes from the German word “sparen”, which means to save. We didn’t want loud discount-style branding. So we made a small basket mascot that makes saving feel calm and friendly.',
			],
		},
		{ type: 'image', src: mascot, alt: 'Sparly basket mascot', tone: 'light', narrow: true },
		{ type: 'image', src: brand, alt: 'Sparly logo, colours and typography', tone: 'light' },
		{
			type: 'text',
			label: 'Launch',
			title: '“No savings, no payment.”',
			body: [
				'Our plan was to start with a pilot in Hamburg. People send us their grocery list, and they pay only if Sparly finds a cheaper option. We planned street and campus activities, social content and referral rewards to support it.',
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
				{ title: 'Leading a big team', body: 'I learned that a clear scope, clear owners and small groups can keep ten people moving, even on a short timeline.' },
				{ title: 'Evidence first', body: 'Checking real prices turned “you might save” into a real number: 41%. That shaped both the product and our pitch.' },
				{ title: 'Next steps', body: 'I’d work on live data from the stores, usability testing for the recommendation flow, and the Hamburg pilot.' },
			],
		},
	],
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@19001b2275a2f67c839295686688e69178df580b/public/pdf/sparly.pdf',
	next: { title: 'Find the treasure', href: '/work/villagetreasure' },
};
