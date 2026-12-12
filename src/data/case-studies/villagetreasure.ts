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
		'A casual mobile game concept where a young villager and his dog explore five landscapes to bring back the village’s stolen treasures.',
	heroImage: { src: hero, alt: 'Village Treasure game on a phone in landscape' },
	heroTone: '#f3e9d6',
	facts: [
		{ label: 'Role', value: 'Game UX/UI Designer' },
		{ label: 'Type', value: 'Casual game concept' },
		{ label: 'Platform', value: 'iOS and Android, landscape' },
		{ label: 'Audience', value: 'Casual players, kids to young adults' },
	],
	tldr: {
		problem: 'Casual players want short, relaxing sessions without complex rules or prior gaming skill.',
		solution: 'A simple clue-explore-find loop in a soft isometric world, with a minimal UI that keeps focus on exploring.',
		outcome: 'Story, core loop, characters, five landscapes, wireframes, UI kit and a Figma prototype.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'The concept' },
		{
			type: 'text',
			label: 'Story',
			title: 'A village waiting for hope to return.',
			body: [
				'Long ago, a mysterious thief stole the village’s treasures and hid them far away. Players guide a brave young villager and his playful dog to find them, one landscape at a time.',
				'The game is free to play. Optional purchases for hints or cosmetics never block players from finishing a level.',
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
				{ title: 'Casual explorers', body: 'People who enjoy slow-paced, exploration-based games.' },
				{ title: 'Kids to young adults', body: 'From kids who like light puzzles to students looking for a relaxing break.' },
				{ title: 'No experience needed', body: 'Tap-based controls and short sessions on the go.' },
			],
		},

		{ type: 'chapter', number: '02', title: 'Game design' },
		{
			type: 'text',
			label: 'Core loop',
			title: 'Clue, explore, find, repeat.',
			body: ['Players get a hint, explore the map and find the treasure within a time limit. Success earns points and stars; failure means a quick retry.'],
		},
		{ type: 'image', src: loop, alt: 'Game flow and core loop diagram', tone: 'light' },
		{ type: 'image', src: characters, alt: 'Character design sheet for the boy and his dog', caption: 'The boy and his dog, who offers hints along the way', tone: 'none' },
		{
			type: 'text',
			label: 'World',
			title: 'Five landscapes, five levels.',
			body: ['A quiet village, a deep forest, a rocky mountain, a calm lake and a wide desert, each with its own hidden spots and clues.'],
		},
		{ type: 'image', src: landscapes, alt: 'Background concept art', tone: 'none' },
		{ type: 'image', src: levels, alt: 'Isometric level designs', tone: 'none' },

		{ type: 'chapter', number: '03', title: 'Interface' },
		{
			type: 'text',
			label: 'Wireframes',
			title: 'Landscape first.',
			body: ['A landscape layout shows wide areas like the village and desert more clearly. Wireframes covered the splash screen, story onboarding, coach marks, gameplay and level completion.'],
		},
		{ type: 'image', src: wireframes, alt: 'Game wireframes', tone: 'light', narrow: true },
		{
			type: 'text',
			label: 'Game UI',
			title: 'A minimal UI over a colourful world.',
			body: ['Progress, coins and hints stay clearly visible but small, so the focus stays on the environment and exploring.'],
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
				{ title: 'Small details, big feeling', body: 'Hints, animations and subtle sounds make the experience feel rewarding.' },
				{ title: 'Keeping scope small', body: 'The challenge was delivering a complete, polished concept within a tight scope.' },
				{ title: 'Next steps', body: 'Prototype a full playable level and test exploration, navigation and immersion with players.' },
			],
		},
	],
	pdf: '/pdf/villagetreasure.pdf',
	next: { title: 'Making saving fun for kids', href: '/work/pockeyapp' },
};
