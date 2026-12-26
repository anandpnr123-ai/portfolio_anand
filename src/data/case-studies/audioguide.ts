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
		'I designed a mobile audio guide that knows where you are in the museum. Walk up to an exhibit and its story starts playing, so you can look at the art and not at your phone.',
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
			'With most museum audio guides, you have to type exhibit numbers and go through menus. That takes your attention away from the art.',
		solution:
			'I designed an app that uses Bluetooth beacons to sense where you’re standing, and plays the right audio by itself.',
		outcome:
			'I ended up with a research-backed concept and a high-fidelity prototype called SoundGuide. It’s hands-free, and any museum can put its own brand on it.',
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
				'Think about the last time you used a museum audio guide. You type a number, go through a menu, pick the content, and do it all again at the next exhibit. Every time, it breaks the flow.',
				'And everyone gets the same content. The guide doesn’t know where you are or what you care about.',
			],
		},
		{ type: 'image', src: problem, alt: 'Visitors scanning a QR code for a digital guide', tone: 'none' },
		{
			type: 'cards',
			numbered: true,
			columns: 2,
			items: [
				{ title: 'Reliance on manual operation', body: 'Typing numbers and going through menus breaks the flow of the visit.' },
				{ title: 'Fixed content delivery', body: 'The content is the same for everyone, however they move through the museum.' },
				{ title: 'No context awareness', body: 'The guide doesn’t know where you are or which exhibit is near you.' },
				{ title: 'Need for a seamless experience', body: 'The information should come to you, at the right time and place.' },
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
			body: 'I did my own research in three museums. I also read about location-aware technology and reviewed the guide apps that already exist.',
			items: ['Interviews', 'Observations', 'Competitive analysis', 'Thematic analysis', 'Literature review', 'Technology research'],
		},
		{ type: 'image', src: interviews, alt: 'Interview locations: Royal Palace Amsterdam, Louvre Paris, Kunsthalle Hamburg', caption: 'I did interviews at the Royal Palace Amsterdam, the Louvre and Kunsthalle Hamburg', tone: 'none' },
		{
			type: 'text',
			label: 'Competitive analysis',
			title: 'What existing guides get wrong.',
			body: [
				'I tried different museum guide apps and devices myself. I looked at onboarding, navigation, content, personalisation, location awareness and accessibility. Most had rich content, but in nearly all of them you still had to pick everything by hand.',
			],
		},
		{ type: 'image', src: competitive, alt: 'Photos of existing museum audio guide apps and devices', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Key insights' },
		{
			type: 'insights',
			items: [
				{ title: 'Manual interaction disrupts engagement', takeaway: 'People want the technology to work in the background, so they can focus on the exhibits.' },
				{ title: 'Navigation is a real struggle', takeaway: 'People need help knowing where they are and what’s nearby, without having to read a map.' },
				{ title: 'Context makes information meaningful', takeaway: 'When the story comes just as you reach the exhibit, it feels natural and is easier to remember.' },
				{ title: 'BLE beacons are the practical choice', takeaway: 'They work well indoors, cost little, use little energy, and the visitor doesn’t have to do anything.' },
				{ title: 'Existing guides lack context', takeaway: 'Very few guides react to where you are right now. I saw that as the opportunity.' },
				{ title: 'The visitor’s own phone wins', takeaway: 'Our phones already have Bluetooth and audio, so museums don’t need extra devices.' },
			],
		},
		{ type: 'image', src: findingManual, alt: 'Visitors looking down at audio guide devices instead of the art', caption: 'What I saw: visitors spend more time looking at the device than at the exhibit', tone: 'none' },
		{ type: 'quote', text: 'Technology should stay in the background. Visitors should focus on the exhibits, not on operating the guide system.', by: 'Visitor experience coordinator, Louvre' },

		{ type: 'chapter', number: '04', title: 'The idea' },
		{
			type: 'cards',
			title: 'How it works',
			columns: 3,
			numbered: true,
			items: [
				{ title: 'Beacons in every room', body: 'Small Bluetooth beacons mark each exhibit or area in the museum.' },
				{ title: 'The phone listens', body: 'The app checks the signals nearby and works out which exhibit you’re standing at.' },
				{ title: 'Audio follows you', body: 'The right story fades in by itself, and fades out as you walk away.' },
			],
		},
		{
			type: 'steps',
			label: 'User journey',
			title: 'A visit in seven steps.',
			intro: 'I wanted it to fit into a normal museum visit and ask for as little as possible.',
			items: [
				{ title: 'Install the app', body: 'Get the app before your visit, or when you arrive.', image: { src: j1, alt: 'Sketch: installing the app' } },
				{ title: 'Quick onboarding', body: 'Pick a few things you like, such as paintings, sculpture or history.', image: { src: j2, alt: 'Sketch: choosing preferences' } },
				{ title: 'Connect to the museum', body: 'Turn on Bluetooth to connect to the museum’s beacons.', image: { src: j3, alt: 'Sketch: connecting to the museum' } },
				{ title: 'Explore freely', body: 'Walk at your own pace. The app keeps track of what’s near you.', image: { src: j4, alt: 'Sketch: exploring the gallery' } },
				{ title: 'Audio plays itself', body: 'The story fades in when you reach an exhibit, and out when you leave.', image: { src: j5, alt: 'Sketch: automatic audio playback' } },
				{ title: 'Go deeper if you like', body: 'Ask questions about the artwork in front of you.', image: { src: j6, alt: 'Sketch: asking a follow-up question' } },
				{ title: 'Keep going', body: 'It keeps going like this through the museum, hands-free.', image: { src: j7, alt: 'Sketch: continuing the journey' } },
			],
		},

		{ type: 'chapter', number: '05', title: 'Design process' },
		{
			type: 'text',
			label: 'Information architecture',
			title: 'Context first.',
			body: ['I put the location-based features first, so the right information is always one step away.'],
		},
		{ type: 'image', src: ia, alt: 'Information architecture diagram', tone: 'light' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Testing the flow before the visuals.',
			body: ['I started with simple wireframes for onboarding, the home screen, connecting to the museum and starting the automatic audio.'],
		},
		{ type: 'image', src: wireframes, alt: 'Low-fidelity wireframes', tone: 'light' },
		{
			type: 'cards',
			label: 'Iteration',
			title: 'What changed after feedback.',
			columns: 3,
			items: [
				{ title: 'Map moved to the home screen', body: 'I had Explore as the second tab. I moved it to the home screen, so visitors see where they are from the start.' },
				{ title: 'Welcome screen added', body: 'I added a screen after the splash that explains the main idea: just walk and listen.' },
				{ title: 'Guidance popup', body: 'If you’re not at the starting point, a popup now guides you there.' },
			],
		},
		{ type: 'image', src: iteration, alt: 'Wireframes before and after iteration', tone: 'light' },

		{ type: 'chapter', number: '06', title: 'Final design' },
		{
			type: 'text',
			label: 'Dark theme',
			title: 'Let the art stay in focus.',
			body: ['I went with a dark interface because galleries are often dim. It also keeps the attention on the artwork.'],
		},
		{ type: 'image', src: hifiOnboarding, alt: 'Onboarding screens', caption: 'Onboarding: welcome, interests and a curated visit', tone: 'light' },
		{ type: 'image', src: hifiCore, alt: 'Core flow screens', caption: 'Core flow: pick a tour, then the audio plays as you reach each artwork', tone: 'light' },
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
				'I gave SoundGuide its own simple, modern look. But I also built it so any museum can make it theirs. They can change the fonts, colours, corner radius and images through design tokens.',
			],
		},
		{ type: 'image', src: branding, alt: 'SoundGuide logo, typography and colours', tone: 'light' },
		{ type: 'image', src: whitelabel, alt: 'The same screen themed for three museum brands', tone: 'light', narrow: true },

		{ type: 'chapter', number: '08', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'What worked', body: 'Every big decision came from my research, and visitors hardly notice the technology.' },
				{ title: 'Limitations', body: 'I couldn’t test the prototype with real beacons in a museum. So I don’t know yet how accurate the detection would be.' },
				{ title: 'Next steps', body: 'I’d like to try it in a real museum, test it with more visitors, and see how useful the AI follow-up questions are.' },
			],
		},
	],
	demo: {
		href: '/demo/audioguide/',
		title: 'Take the tour yourself.',
		body: 'Connect to the museum, walk from painting to painting and hear each story start by itself. You can click through every flow from this case study.',
		from: '06',
	},
	pdf: 'https://cdn.jsdelivr.net/gh/anandpnr123-ai/portfolio_anand@643ddc17cc15918f9f298f2f6b06bc032971c960/public/pdf/finalproject.pdf',
	next: { title: 'Less work. Better campaign', href: '/work/dsp' },
};
