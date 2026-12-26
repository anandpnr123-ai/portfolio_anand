import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/case/livlyt/hero.webp';
import creators from '../../assets/case/livlyt/creators.webp';
import type from '../../assets/case/livlyt/type.webp';
import colours from '../../assets/case/livlyt/colours.webp';
import home from '../../assets/case/livlyt/home.webp';
import categories from '../../assets/case/livlyt/categories.webp';
import personal from '../../assets/case/livlyt/personal.webp';
import browse from '../../assets/case/livlyt/browse.webp';
import watch from '../../assets/case/livlyt/watch.webp';
import setup from '../../assets/case/livlyt/setup.webp';
import live from '../../assets/case/livlyt/live.webp';
import interests from '../../assets/case/livlyt/interests.webp';
import profile from '../../assets/case/livlyt/profile.webp';
import chats from '../../assets/case/livlyt/chats.webp';
import message from '../../assets/case/livlyt/message.webp';

export const livlyt: CaseStudy = {
	slug: 'livlyt',
	theme: 'dark',
	eyebrow: 'Case study · Lyvlyt',
	title: 'Lyvlyt: a simpler way to watch and go live.',
	summary:
		'Lyvlyt is a mobile app for watching and sharing live videos. We wanted it to be easy to find something you like, and just as easy to start your own live.',
	heroImage: { src: hero, alt: 'Lyvlyt logo above a hand holding a phone with the app’s home screen' },
	heroTone: 'transparent',
	heroRatio: '2400 / 1429',
	facts: [
		{ label: 'Role', value: 'UX/UI Designer' },
		{ label: 'Team', value: 'Team lead, lead designer, user researcher' },
		{ label: 'Platform', value: 'Mobile app' },
		{ label: 'Year', value: '2021 · earlier work' },
	],
	tldr: {
		problem: 'Streaming apps have a lot to watch, but people get lost in them. Sharing your own video is often slow too.',
		solution: 'We kept the home screen simple, matched it to your interests, and put the live button in the middle of the navigation.',
		outcome: 'The style guide and the screens for home, live, chat and profile.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The idea' },
		{
			type: 'text',
			label: 'Context',
			title: 'One of my earlier projects.',
			body: [
				'This is from 2021. I’ve kept the screens as they were, dark theme and purple gradients included, so you can see how my work looked back then.',
				'The app is for people who want to share what they do, like painting, cooking or working out, and for people who enjoy watching it live.',
			],
		},
		{ type: 'image', src: creators, alt: 'People filming themselves cooking, talking, painting, exercising and doing yoga on a beach', tone: 'none' },

		{ type: 'chapter', number: '02', title: 'What we learned' },
		{
			type: 'text',
			label: 'Research',
			title: 'There was enough to watch. Finding the right thing was hard.',
			body: ['Our user research showed that people didn’t need more content. They needed help to find what they like, without feeling overwhelmed.'],
		},
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Hard to find', body: 'It was difficult to find videos that match what you like.' },
				{ title: 'Slow to share', body: 'Uploading a video took too long, or felt too complicated.' },
				{ title: 'Hard to manage', body: 'Handling preferences across more than one account was confusing.' },
			],
		},

		{ type: 'chapter', number: '03', title: 'Style guide' },
		{
			type: 'text',
			label: 'Look and feel',
			title: 'Purple on a dark theme.',
			body: ['Purple was the main colour because it feels creative. We paired it with a dark theme, so the videos stand out and it’s easier on the eyes when you watch for a long time.'],
		},
		{ type: 'image', src: type, alt: 'Typography: Inter, with 48px headings and 15px body text', caption: 'Typography', tone: 'none' },
		{ type: 'image', src: colours, alt: 'Colours: purple #A463DB, light purple #F6EBFF, grey #B8B8B8 and near black #0F0517', caption: 'Colours', tone: 'none' },

		{ type: 'chapter', number: '04', title: 'The screens' },
		{
			type: 'steps',
			label: 'Home',
			title: 'Something to watch, right away.',
			items: [
				{ title: 'Filter in one tap', body: 'Tabs for what’s popular, near you or picked for you, with live videos and popular creators below.', image: { src: home, alt: 'Home screen with filter tabs, live videos, popular creators and categories' } },
				{ title: 'Browse by interest', body: 'Categories like food, art, sports and music, and a row of videos for each.', image: { src: categories, alt: 'Home screen scrolled to the categories, with Art and Culture and Sports and Outdoor below' } },
				{ title: 'Make it yours', body: 'A card on the home screen asks you to complete your profile, so the app can show you better videos.', image: { src: personal, alt: 'Home screen scrolled to a card saying Get your personalised experience, with a Complete profile button' } },
			],
		},
		{
			type: 'steps',
			label: 'Live',
			title: 'Watch a live, or start one.',
			items: [
				{ title: 'Pick a live', body: 'Each category shows who is live now and how many people are watching.', image: { src: browse, alt: 'Art and Culture category with six live videos' } },
				{ title: 'Watch', body: 'The video fills the screen. You can like, comment and share from the side.', image: { src: watch, alt: 'Full-screen live video of a man painting' } },
				{ title: 'Set up your own', body: 'Tap the button in the navigation, add one line about what you’re doing, and continue.', image: { src: setup, alt: 'Going live: a field for a one-line description over the camera view' } },
				{ title: 'Go live', body: 'You see your comments and likes as they come in, and you can end the live at any time.', image: { src: live, alt: 'A live painting session with the End live button' } },
			],
		},
		{
			type: 'steps',
			label: 'Profile and chat',
			title: 'Your interests and your people.',
			items: [
				{ title: 'Choose interests', body: 'Pick the topics you like and how you want to be addressed.', image: { src: interests, alt: 'Profile set-up with pronouns and nine interests' } },
				{ title: 'Your profile', body: 'Followers, preferences and settings in one place.', image: { src: profile, alt: 'Profile screen with followers, preferences, referrals and settings' } },
				{ title: 'Your chats', body: 'All your conversations in one list.', image: { src: chats, alt: 'Chat list with four conversations' } },
				{ title: 'Talk directly', body: 'If you enjoyed a live, you can message the creator.', image: { src: message, alt: 'Conversation about a painting live' } },
			],
		},

		{ type: 'chapter', number: '05', title: 'Conclusion' },
		{
			type: 'text',
			label: 'Summary',
			title: 'Easy to watch, easy to share.',
			body: ['We didn’t try to add more to an already busy kind of app. We focused on helping you find the right video, start a live quickly and talk to the people you watch.'],
		},
	],
	pdf: '/pdf/livlyt.pdf',
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
