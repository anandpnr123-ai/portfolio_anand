import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/pass.webp';
import cover from '../../assets/case/pass/cover.webp';
import travellers from '../../assets/case/pass/travellers.webp';
import flow from '../../assets/case/pass/flow.webp';
import wireframes from '../../assets/case/pass/wireframes.webp';
import type from '../../assets/case/pass/type.webp';
import colours from '../../assets/case/pass/colours.webp';
import passScreen from '../../assets/case/pass/pass.webp';
import places from '../../assets/case/pass/places.webp';
import map from '../../assets/case/pass/map.webp';
import attraction from '../../assets/case/pass/attraction.webp';
import transport from '../../assets/case/pass/transport.webp';
import nearby from '../../assets/case/pass/nearby.webp';

export const pass: CaseStudy = {
	slug: 'pass',
	eyebrow: 'Case study · Virtual Pass',
	title: 'Virtual Pass: your whole trip on one digital pass.',
	summary:
		'I designed a pass for a travel app that replaces paper tickets. You scan one QR code to get in, and the places, maps and transport for your trip are on the same screen.',
	heroImage: { src: hero, alt: 'Virtual Pass screens: the QR pass and the map of places to visit' },
	heroTone: '#e9e6f6',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Type', value: 'Design concept' },
		{ label: 'Year', value: '2022 · earlier work' },
		{ label: 'Audience', value: 'Millennial travellers' },
	],
	tldr: {
		problem: 'Paper passes are easy to lose, they get checked again and again, and they tell you nothing about the place you’re visiting.',
		solution: 'I put the ticket, the plan for the day, the map and the transport options together in one pass.',
		outcome: 'I designed the user flow, wireframes, a small style guide and the final screens.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The idea' },
		{
			type: 'text',
			label: 'Context',
			title: 'One of my earlier projects.',
			body: [
				'This is a concept I designed in 2022. I’ve kept the screens as they were, so you can see how I was working back then.',
				'The idea was simple. If you buy a city pass for New York, you shouldn’t need a paper ticket, a map app and a guidebook to use it.',
			],
		},
		{ type: 'image', src: cover, alt: 'Virtual Pass cover: a New York three-day pass with a QR code, in front of the city skyline', tone: 'none' },
		{
			type: 'cards',
			label: 'Market',
			title: 'What was already out there.',
			intro: 'I looked at paper passes and at travel apps like Booking.com, Tripadvisor and Airbnb.',
			columns: 3,
			items: [
				{ title: 'Paper passes', body: 'Tickets, maps and attraction details all come separately, and any of them can get lost or damaged.' },
				{ title: 'Travel apps', body: 'They have e-tickets and basic information. But many don’t have live updates, navigation or nearby suggestions, so you keep switching apps.' },
				{ title: 'The opportunity', body: 'Bring entry, directions, attraction details and nearby places together in one pass.' },
			],
		},

		{ type: 'chapter', number: '02', title: 'The travellers' },
		{ type: 'image', src: travellers, alt: 'Groups of young travellers taking a selfie, sightseeing and queuing outside a building', tone: 'none' },
		{
			type: 'text',
			label: 'Persona',
			title: 'Samantha, 30, graphic designer.',
			body: [
				'I designed for millennials, and Samantha was my persona. She has a busy schedule, plans her trips on her phone and laptop, and shares them with her friends.',
				'She looks for unusual places, wants booking to be easy, and likes to save money without making the trip worse.',
			],
		},
		{
			type: 'cards',
			columns: 2,
			items: [
				{ title: 'Convenience matters', body: 'They want travel to be simple and quick.' },
				{ title: 'Smooth experiences', body: 'They don’t want anything to get in the way of a good time.' },
				{ title: 'Social and sharing', body: 'They share their trips, and they trust reviews from other travellers.' },
				{ title: 'Explorers at heart', body: 'They like new places, and tools that help them find hidden gems.' },
			],
		},
		{
			type: 'chips',
			label: 'Features',
			title: 'What I decided to add to the pass.',
			items: ['GPS navigation', 'Location details on arrival', 'Next stop and transport', 'Digital guide', 'Ratings and reviews'],
		},

		{ type: 'chapter', number: '03', title: 'Flow and wireframes' },
		{
			type: 'text',
			label: 'Layout',
			title: 'Easy to read while you’re walking.',
			body: ['I grouped related information together and made the important things stand out first: the QR code, the attraction and the way there.'],
		},
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: flow, alt: 'User flow: landing screen, booking list, current booking, booking details, scanning at entry point, confirmed entry', caption: 'The flow, from opening the app to confirmed entry' },
				{ src: wireframes, alt: 'Wireframes of the pass screen and the attraction details', caption: 'Wireframes of the pass and the attraction details' },
			],
		},

		{ type: 'chapter', number: '04', title: 'Visual design' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: type, alt: 'Typography: SF Pro from 24px bold headings to 12px body text', caption: 'Typography' },
				{ src: colours, alt: 'Colours: primary blue #5669FF with lighter tints, and five greys', caption: 'Colours' },
			],
		},
		{
			type: 'steps',
			label: 'The pass',
			title: 'Your ticket and your plan, together.',
			items: [
				{ title: 'Scan to enter', body: 'The QR code is large and at the top. If it can’t be scanned, the booking ID below it is the backup.', image: { src: passScreen, alt: 'Pass screen with the brand logo, QR code and booking ID' } },
				{ title: 'See what’s next', body: 'A timeline shows the places you will visit and where you are now, with the transport included in your pass.', image: { src: places, alt: 'Timeline of places to visit, with subway, bus and ferry below' } },
				{ title: 'Switch to the map', body: 'The same places on a map, so you can see how far apart they are.', image: { src: map, alt: 'Map view with the four places connected by a route' } },
			],
		},
		{
			type: 'steps',
			label: 'The attraction',
			title: 'Details when you get there.',
			items: [
				{ title: 'Read about it', body: 'When you arrive, the app shows you an overview and the highlights. You can open the digital guide for more.', image: { src: attraction, alt: 'Empire State Building details with an overview and highlights' } },
				{ title: 'Get to the next stop', body: 'Train, bus and ferry times, and whether your pass covers each one.', image: { src: transport, alt: 'Transport options showing where the E-Pass is accepted, with a map' } },
				{ title: 'Find more nearby', body: 'Other attractions close by, with distance and rating, in case you have time left.', image: { src: nearby, alt: 'List of nearby attractions with distances and ratings' } },
			],
		},

		{ type: 'chapter', number: '05', title: 'Conclusion' },
		{
			type: 'text',
			label: 'Summary',
			title: 'One pass instead of many tickets.',
			body: ['I started with replacing the paper ticket. By the end, the pass also covered the plan, the directions and the guide, so you can stay in one app for the whole day.'],
		},
	],
	pdf: '/pdf/pass.pdf',
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
