import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/audioguide.webp';
import gallery from '../../assets/case/audioguide/gallery.webp';
import problem from '../../assets/case/audioguide/problem.webp';
import interviews from '../../assets/case/audioguide/interviews.webp';
import competitive from '../../assets/case/audioguide/competitive.webp';
import findingManual from '../../assets/case/audioguide/finding-manual.webp';
import j1 from '../../assets/case/audioguide/journey-1.webp';
import j2 from '../../assets/case/audioguide/journey-2.webp';
import j3 from '../../assets/case/audioguide/journey-3.webp';
import j4 from '../../assets/case/audioguide/journey-4.webp';
import j5 from '../../assets/case/audioguide/journey-5.webp';
import j6 from '../../assets/case/audioguide/journey-6.webp';
import j7 from '../../assets/case/audioguide/journey-7.webp';
import ia from '../../assets/case/audioguide/ia.webp';
import wireframes from '../../assets/case/audioguide/wireframes.webp';
import iteration from '../../assets/case/audioguide/iteration.webp';
import hifiOnboarding from '../../assets/case/audioguide/hifi-onboarding.webp';
import hifiCore from '../../assets/case/audioguide/hifi-core.webp';
import hifiBle from '../../assets/case/audioguide/hifi-ble.webp';
import hifiNav from '../../assets/case/audioguide/hifi-nav.webp';
import branding from '../../assets/case/audioguide/branding.webp';
import whitelabel from '../../assets/case/audioguide/whitelabel.webp';

const proto = (start: string) =>
	`https://www.figma.com/proto/UR1eH1Nx2tF37Ko5Fzmb0N/Final-project?node-id=116-2&p=f&scaling=scale-down&content-scaling=fixed&starting-point-node-id=${start}&show-proto-sidebar=1`;

export const audioguide: CaseStudy = {
	slug: 'audioguide',
	eyebrow: 'Case study · Audio guide',
	title: 'A smart audio guide for personalised museum visits.',
	summary:
		'A context-aware mobile audio guide that plays the right story automatically as visitors walk up to an exhibit, so they can look at the art instead of their phone.',
	heroImage: { src: hero, alt: 'SoundGuide app screens held in hand' },
	heroTone: '#efe9df',
	facts: [
		{ label: 'Role', value: 'UX Researcher · UX/UI Designer' },
		{ label: 'Type', value: 'MA UX Design final project' },
		{ label: 'Year', value: '2026' },
		{ label: 'Research in', value: 'Amsterdam · Paris · Hamburg' },
	],
	tldr: {
		problem:
			'Museum audio guides make visitors type exhibit numbers and browse menus, which pulls attention away from the art.',
		solution:
			'An app that uses Bluetooth beacons to detect where visitors stand and plays the matching audio automatically.',
		outcome:
			'A research-backed concept and high-fidelity prototype for a hands-free, white-label guide called SoundGuide.',
	},
	blocks: [
		{ type: 'links', label: 'Interactive demo', title: 'Walk through the museum yourself before reading.', items: [{ label: 'Explore the demo', href: '/demo/audioguide/' }] },
		{ type: 'image', src: gallery, alt: 'Visitors in a quiet museum gallery', tone: 'none' },

		{ type: 'chapter', number: '01', title: 'The problem' },
		{
			type: 'text',
			label: 'Context',
			title: 'Audio guides make visitors do the work.',
			body: [
				'Most museum audio guides rely on manual steps: entering exhibit numbers, navigating menus or picking content again and again. Every action interrupts the natural flow of exploring.',
				'They also give everyone the same fixed content, with no awareness of where a visitor is or what they care about.',
			],
		},
		{ type: 'image', src: problem, alt: 'Visitors scanning a QR code for a digital guide', tone: 'none' },
		{
			type: 'cards',
			numbered: true,
			columns: 2,
			items: [
				{ title: 'Reliance on manual operation', body: 'Typing numbers and browsing menus breaks the flow of the visit.' },
				{ title: 'Fixed content delivery', body: 'Standard content that never adapts to how people move through the museum.' },
				{ title: 'No context awareness', body: 'Guides don’t know where the visitor is or which exhibit is nearby.' },
				{ title: 'Need for a seamless experience', body: 'Information should arrive by itself, at the right time and place.' },
			],
		},
		{
			type: 'quote',
			text: 'How can a context-aware audio guide deliver the right content based on where a visitor is and what they are looking at?',
			by: 'Research question',
		},

		{ type: 'chapter', number: '02', title: 'Research' },
		{
			type: 'chips',
			label: 'Approach',
			title: 'A mixed-methods study.',
			body: 'I combined first-hand research in three museums with secondary research on context-aware technology and a review of existing guide apps.',
			items: ['Interviews', 'Observations', 'Competitive analysis', 'Thematic analysis', 'Literature review', 'Technology research'],
		},
		{ type: 'image', src: interviews, alt: 'Interview locations: Royal Palace Amsterdam, Louvre Paris, Kunsthalle Hamburg', caption: 'Interviews at the Royal Palace Amsterdam, the Louvre and Kunsthalle Hamburg', tone: 'none' },
		{
			type: 'text',
			label: 'Competitive analysis',
			title: 'What existing guides get wrong.',
			body: [
				'I tested museum guide apps and devices on onboarding, navigation, content delivery, personalisation, location awareness and accessibility. Most offered rich content, but nearly all still depended on manual selection.',
			],
		},
		{ type: 'image', src: competitive, alt: 'Photos of existing museum audio guide apps and devices', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Key insights' },
		{
			type: 'insights',
			items: [
				{ title: 'Manual interaction disrupts engagement', takeaway: 'Visitors want technology that works in the background so they can focus on the exhibits.' },
				{ title: 'Navigation is a real struggle', takeaway: 'People need help understanding where they are and what’s nearby, without relying on maps.' },
				{ title: 'Context makes information meaningful', takeaway: 'Content delivered at the moment someone reaches an exhibit feels natural and is easier to remember.' },
				{ title: 'BLE beacons are the practical choice', takeaway: 'Accurate indoors, low cost and low energy, and they need no action from the visitor.' },
				{ title: 'Existing guides lack context', takeaway: 'Very few solutions adapt to a visitor’s real-time location; that is the opportunity.' },
				{ title: 'The visitor’s own phone wins', takeaway: 'Smartphones already have Bluetooth and audio, so museums need no extra hardware.' },
			],
		},
		{ type: 'image', src: findingManual, alt: 'Visitors looking down at audio guide devices instead of the art', caption: 'Observed: visitors spend more time on their device than on the exhibit', tone: 'none' },
		{ type: 'quote', text: 'Technology should stay in the background. Visitors should focus on the exhibits, not on operating the guide system.', by: 'Visitor experience coordinator, Louvre' },

		{ type: 'chapter', number: '04', title: 'The idea' },
		{
			type: 'cards',
			title: 'How it works',
			columns: 3,
			numbered: true,
			items: [
				{ title: 'Beacons in every room', body: 'Small Bluetooth beacons mark each exhibit or zone in the museum.' },
				{ title: 'The phone listens', body: 'The app compares nearby signals to find the exhibit the visitor is standing at.' },
				{ title: 'Audio follows you', body: 'The matching story fades in automatically and fades out as you walk on.' },
			],
		},
		{
			type: 'steps',
			label: 'User journey',
			title: 'A visit in seven steps.',
			intro: 'The experience fits into a normal museum visit and asks for as little interaction as possible.',
			items: [
				{ title: 'Install the app', body: 'Get the app before or at the start of the visit.', image: { src: j1, alt: 'Sketch: installing the app' } },
				{ title: 'Quick onboarding', body: 'Pick a few interests like paintings, sculpture or history.', image: { src: j2, alt: 'Sketch: choosing preferences' } },
				{ title: 'Connect to the museum', body: 'Turn on Bluetooth to join the beacon network.', image: { src: j3, alt: 'Sketch: connecting to the museum' } },
				{ title: 'Explore freely', body: 'Walk at your own pace; the app tracks nearby exhibits.', image: { src: j4, alt: 'Sketch: exploring the gallery' } },
				{ title: 'Audio plays itself', body: 'Narration fades in at an exhibit and out as you leave.', image: { src: j5, alt: 'Sketch: automatic audio playback' } },
				{ title: 'Go deeper if you like', body: 'Ask follow-up questions about the artwork in front of you.', image: { src: j6, alt: 'Sketch: asking a follow-up question' } },
				{ title: 'Keep going', body: 'The same loop repeats through the museum, hands-free.', image: { src: j7, alt: 'Sketch: continuing the journey' } },
			],
		},

		{ type: 'chapter', number: '05', title: 'Design process' },
		{
			type: 'text',
			label: 'Information architecture',
			title: 'Context first.',
			body: ['The structure puts context-aware features up front, so the right information is always one step away.'],
		},
		{ type: 'image', src: ia, alt: 'Information architecture diagram', tone: 'light' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Testing the flow before the visuals.',
			body: ['Low-fidelity wireframes covered onboarding, the home screen, connecting to the museum and starting automatic audio.'],
		},
		{ type: 'image', src: wireframes, alt: 'Low-fidelity wireframes', tone: 'light' },
		{
			type: 'cards',
			label: 'Iteration',
			title: 'What changed after feedback.',
			columns: 3,
			items: [
				{ title: 'Map moved to the home screen', body: 'Explore was the second tab; now visitors see where they are from the very start.' },
				{ title: 'Welcome screen added', body: 'A screen after the splash explains the main feature: just walk and listen.' },
				{ title: 'Guidance popup', body: 'If a visitor isn’t at the starting point, a popup guides them there.' },
			],
		},
		{ type: 'image', src: iteration, alt: 'Wireframes before and after iteration', tone: 'light' },

		{ type: 'chapter', number: '06', title: 'Final design' },
		{
			type: 'text',
			label: 'Dark theme',
			title: 'Let the art stay in focus.',
			body: ['The dark interface suits dim gallery spaces and keeps artworks as the visual focus.'],
		},
		{ type: 'image', src: hifiOnboarding, alt: 'Onboarding screens', caption: 'Onboarding: welcome, interests and a curated visit', tone: 'light' },
		{ type: 'image', src: hifiCore, alt: 'Core flow screens', caption: 'Core flow: pick a tour, then audio plays as you reach each artwork', tone: 'light' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: hifiBle, alt: 'Bluetooth connection flow screens', caption: 'Connecting to the museum’s beacons' },
				{ src: hifiNav, alt: 'Navigation to the starting point', caption: 'Guiding visitors to their starting point' },
			],
		},
		{
			type: 'links',
			label: 'Prototype',
			title: 'Try it in Figma.',
			items: [
				{ label: 'Onboarding', href: proto('121%3A203') },
				{ label: 'Core flow · first visit', href: proto('183%3A726') },
				{ label: 'Navigating to an exhibit', href: proto('262%3A3863') },
				{ label: 'Core flow · returning visitor', href: proto('310%3A2765') },
			],
		},

		{ type: 'chapter', number: '07', title: 'Branding' },
		{
			type: 'text',
			label: 'SoundGuide',
			title: 'One product, any museum.',
			body: [
				'SoundGuide has its own modern, minimal identity, but it’s built white-label: museums can swap fonts, colours, corner radius and imagery through design tokens and keep their own brand.',
			],
		},
		{ type: 'image', src: branding, alt: 'SoundGuide logo, typography and colours', tone: 'light' },
		{ type: 'image', src: whitelabel, alt: 'The same screen themed for three museum brands', tone: 'light', narrow: true },

		{ type: 'chapter', number: '08', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'What worked', body: 'Every major decision came from research, and the technology stays almost invisible to visitors.' },
				{ title: 'Limitations', body: 'The prototype wasn’t tested with real beacons in a museum, so detection accuracy is still unproven.' },
				{ title: 'Next steps', body: 'Pilot in a real museum, test with more visitors and evaluate the AI follow-up questions.' },
			],
		},
	],
	demo: {
		href: '/demo/audioguide/',
		title: 'Take the tour yourself.',
		body: 'Connect to the museum, walk from painting to painting and hear each story start by itself. Every flow from this case study is clickable.',
		from: '06',
	},
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@643ddc17cc15918f9f298f2f6b06bc032971c960/public/pdf/finalproject.pdf',
	next: { title: 'Less work. Better campaign', href: '/work/dsp' },
};
