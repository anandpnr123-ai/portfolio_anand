import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/images/thumbs/villagetreasure.webp';
import keyart from '../../assets/case/villagetreasure/keyart.webp';
import story from '../../assets/case/villagetreasure/story.webp';
import loop from '../../assets/case/villagetreasure/loop.webp';
import characters from '../../assets/case/villagetreasure/characters.webp';
import landscapes from '../../assets/case/villagetreasure/landscapes.webp';
import levels from '../../assets/case/villagetreasure/levels.webp';
import wireframes from '../../assets/case/villagetreasure/wireframes.webp';
import assets from '../../assets/case/villagetreasure/assets.webp';
import screens from '../../assets/case/villagetreasure/screens.webp';
import ui from '../../assets/case/villagetreasure/ui.webp';
import completion from '../../assets/case/villagetreasure/completion.webp';

export const villagetreasure: CaseStudy = {
	slug: 'villagetreasure',
	eyebrow: 'Case study · Village Treasure',
	title: 'Village Treasure: a calm 3D treasure hunt for mobile.',
	summary:
		'I designed a casual mobile game where a young villager and his dog travel through five landscapes to bring back the village’s stolen treasures.',
	heroImage: { src: hero, alt: 'Village Treasure game on a phone in landscape' },
	heroTone: '#f3e9d6',
	facts: [
		{ label: 'Role', value: 'Game UX/UI Designer' },
		{ label: 'Type', value: 'Academic project · casual game concept' },
		{ label: 'Platform', value: 'iOS and Android, landscape' },
		{ label: 'Audience', value: 'Casual players, kids to young adults' },
	],
	tldr: {
		problem: 'Casual players want short, relaxing games. They don’t want complex rules, and they may not have played much before.',
		solution: 'I kept the loop simple: get a clue, explore, find the treasure. It all happens in a soft isometric world, with very little UI in the way.',
		outcome: 'I created the story, core loop, characters, five landscapes, wireframes, a UI kit and a Figma prototype.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The concept' },
		{
			type: 'text',
			label: 'Story',
			title: 'A village waiting for hope to return.',
			body: [
				'Long ago, a mysterious thief stole the village’s treasures and hid them far away. You help a brave young villager and his playful dog find them, one landscape at a time.',
				'The game is free to play. You can buy hints or cosmetics if you want, but you never have to pay to finish a level.',
			],
		},
		{ type: 'image', src: keyart, alt: 'Village Treasure key art with the boy and his dog', tone: 'none' },
		{ type: 'image', src: story, alt: 'The quiet village where the story begins', tone: 'none' },
		{
			type: 'cards',
			label: 'Players',
			title: 'Designed for short, relaxed play.',
			columns: 3,
			items: [
				{ title: 'Casual explorers', body: 'People who like slow games where you explore.' },
				{ title: 'Kids to young adults', body: 'From kids who like simple puzzles to students who want a relaxing break.' },
				{ title: 'No experience needed', body: 'You just tap to play, in short sessions, wherever you are.' },
			],
		},

		{ type: 'chapter', number: '02', title: 'Game design' },
		{
			type: 'text',
			label: 'Core loop',
			title: 'Clue, explore, find, repeat.',
			body: ['You get a hint, explore the map and find the treasure before the time runs out. If you find it, you earn points and stars. If you don’t, you can quickly try again.'],
		},
		{ type: 'image', src: loop, alt: 'Game flow and core loop diagram', tone: 'light' },
		{ type: 'image', src: characters, alt: 'Character design sheet for the boy and his dog', caption: 'The boy and his dog, who gives you hints along the way', tone: 'none' },
		{
			type: 'text',
			label: 'World',
			title: 'Five landscapes, five levels.',
			body: ['I designed five places: a quiet village, a deep forest, a rocky mountain, a calm lake and a wide desert. Each one has its own hidden spots and clues.'],
		},
		{ type: 'image', src: landscapes, alt: 'Background concept art', tone: 'none' },
		{ type: 'image', src: levels, alt: 'Isometric level designs', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Interface' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Landscape first.',
			body: ['I chose landscape because it shows wide places like the village and the desert better. I made wireframes for the splash screen, story, coach marks, gameplay and level completion.'],
		},
		{ type: 'image', src: wireframes, alt: 'Game wireframes', tone: 'light', narrow: true },
		{
			type: 'text',
			label: 'Game UI',
			title: 'A minimal UI over a colourful world.',
			body: ['I kept the progress, coins and hints easy to see but small, so your attention stays on the world and on exploring.'],
		},
		{ type: 'image', src: ui, alt: 'Annotated gameplay screen', caption: 'Level progress, points, rules, settings, countdown and navigation controls', tone: 'none' },
		{ type: 'image', src: screens, alt: 'Splash, onboarding story and target hint screens', caption: 'Splash, story onboarding and target hints', tone: 'none' },
		{ type: 'image', src: completion, alt: 'Completion and next level screens', caption: 'Completion state and progress to the next level', tone: 'none' },
		{ type: 'image', src: assets, alt: 'UI asset breakdown: buttons, badges, cards and chest', caption: 'Asset breakdown', tone: 'light' },

		{ type: 'chapter', number: '04', title: 'Reflection' },
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Small details, big feeling', body: 'Small things like hints, animations and soft sounds make the game feel rewarding.' },
				{ title: 'Keeping scope small', body: 'The hard part for me was making it feel complete and polished within a small scope.' },
				{ title: 'Next steps', body: 'I’d like to build one full playable level and test it with players, to see how they explore, find their way and get into the world.' },
			],
		},
	],
	pdf: '/pdf/villagetreasure.pdf',
	next: { title: 'Making saving fun for kids', href: '/work/pockeyapp' },
};
