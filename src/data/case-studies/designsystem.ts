import type { CaseStudy } from '../caseStudyTypes';
import hero from '../../assets/case/designsystem/hero-wide.webp';
import ecosystem from '../../assets/case/designsystem/ecosystem.webp';
import colorOldNew from '../../assets/case/designsystem/color-old-new.webp';
import spacingOldNew from '../../assets/case/designsystem/spacing-old-new.webp';
import borderOldNew from '../../assets/case/designsystem/border-old-new.webp';
import process from '../../assets/case/designsystem/process.webp';
import architecture from '../../assets/case/designsystem/architecture.webp';
import logicFlow from '../../assets/case/designsystem/logic-flow.webp';
import semanticColors from '../../assets/case/designsystem/semantic-colors.webp';
import typography from '../../assets/case/designsystem/typography.webp';
import oneToken from '../../assets/case/designsystem/one-token.webp';
import switchingPreview from '../../assets/case/designsystem/switching-preview.webp';
import brandPalettes from '../../assets/case/designsystem/brand-palettes.webp';
import headerMatrix from '../../assets/case/designsystem/header-matrix.webp';
import modalVariants from '../../assets/case/designsystem/modal-variants.webp';
import headerLayouts from '../../assets/case/designsystem/header-layouts.webp';
import buttonStates from '../../assets/case/designsystem/button-states.webp';
import messagesWhich from '../../assets/case/designsystem/messages-which.webp';
import toastBehaviour from '../../assets/case/designsystem/toast-behaviour.webp';
import headerVariants from '../../assets/case/designsystem/header-variants.webp';
import handoffRules from '../../assets/case/designsystem/handoff-rules.webp';
import tokenExample from '../../assets/case/designsystem/token-example.webp';
import products from '../../assets/case/designsystem/products.webp';
import validation from '../../assets/case/designsystem/validation.webp';

export const designsystem: CaseStudy = {
	slug: 'designsystem',
	eyebrow: 'Case study · Design system',
	title: 'One foundation. Multiple identities.',
	summary:
		'I started and led the first version of our white-label design system, for a travel booking platform. The idea was simple: one set of components that works for every client brand and product, without designing things again each time.',
	heroImage: {
		src: hero,
		alt: 'The same search input and button shown in three brand modes, each with a different colour and corner radius',
	},
	heroTone: '#ecebe7',
	facts: [
		{ label: 'Role', value: 'Design system lead · first version' },
		{ label: 'Team', value: 'Me + a junior designer, with developers and designers' },
		{ label: 'Scale', value: '10 client brands · 2–3 products' },
		{ label: 'Platforms', value: 'Mobile · Web · Tablet' },
	],
	clients: {
		title: 'Banks, airlines and loyalty brands, each with their own look.',
		body: 'The design system I started grew from 2 brands to 10 in 18 months. The first version took under a month.',
		label: 'Clients I’ve designed for at Unravel',
		// Larger, better-known brands first. Etihad and Scoot are not on this design system:
		// their ramps are built from public brand colours, not from our Figma file
		items: [
			{ name: 'Amex', swatches: ['#99C5EC', '#66A9E2', '#338CD9', '#006FCF', '#0059A6'] },
			{ name: 'Etihad', swatches: ['#EBD9AE', '#DBBB6C', '#C4921B', '#8F6812', '#4A2E1C'] },
			{ name: 'Emirates NBD', swatches: ['#D1E4FA', '#2E83EA', '#1052A2', '#072447', '#062141'] },
			{ name: 'DIB', swatches: ['#A1B2AE', '#738B86', '#44655D', '#153E35', '#11322A'] },
			{ name: 'QIB', swatches: ['#99D2ED', '#66BBE4', '#33A4DB', '#0075B0', '#005D8C'] },
			{ name: 'Nexi', swatches: ['#BCBDE4', '#9294D3', '#6467C0', '#2D32AA', '#272D86'] },
			{ name: 'Scoot', swatches: ['#FFF9B8', '#FFF266', '#FFE900', '#C7B600', '#1D1D1B'] },
			{ name: 'Tawuniya', swatches: ['#C4B5FB', '#A691F9', '#896CF7', '#6B47F5', '#5639C4'] },
			{ name: 'Trust Bank', swatches: ['#99D7F2', '#66C3EC', '#33AFE6', '#009DDC', '#007EB0'] },
			{ name: 'Smiles', swatches: ['#DDB6EE', '#CB91E3', '#B66BD6', '#8C42C6', '#7432A7'] },
		],
	},
	tldr: {
		problem:
			'Every client had their own look, but the product underneath was the same. We were still handling styles by hand, so every change was slow and things didn’t always match.',
		solution:
			'I set up a token system in Figma. Each brand’s values sit in their own mode, and the components pick them up. So one component works for every brand.',
		outcome:
			'The system is used in production across client brands and products. It now carries 10 brands, up from 2. Handoff is clearer and we repeat less design work.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'Overview' },
		{
			type: 'text',
			label: 'Context',
			title: 'Beyond reusable components.',
			body: [
				'At Unravel, one platform served several client brands, each with its own look and needs. As we added more clients, it got harder to keep everything consistent. We had to manage the styling and components again for every brand.',
				'I felt we needed one common base that could carry any brand and still keep the product the same underneath. So I started the design system and led its first version.',
			],
		},
		{
			type: 'image',
			src: ecosystem,
			alt: 'Diagram: client brands feed into one shared design system, which serves mobile, web and tablet across several products',
			caption: 'Many brands, one base, several products and platforms. I’ve kept the brands anonymous on the screens.',
			tone: 'none',
		},

		{ type: 'chapter', number: '02', title: 'The challenge' },
		{
			type: 'text',
			label: 'Problem',
			title: 'Different identities. One product foundation.',
			body: [
				'Each client came with their own brand guidelines, but the product followed the same patterns for everyone. We were working with static styles, manual decisions and notes spread across separate documents.',
				'So if we changed one shared component, we could end up making the same change several times. The products didn’t need to look the same. They needed to work the same, with each client’s look on top.',
			],
		},
		{
			type: 'cards',
			columns: 2,
			numbered: true,
			items: [
				{ title: 'Fragmented styling', body: 'Each brand had its own fixed values, so it was hard to change anything in one place.' },
				{ title: 'Limited reuse', body: 'We were doing the same work more than once, and shared improvements took longer.' },
				{ title: 'Inconsistent decisions', body: 'Spacing, type and components slowly started to look and behave differently across products.' },
				{ title: 'Scaling complexity', body: 'Every new brand or requirement gave us one more thing to maintain by hand.' },
			],
		},
		{
			type: 'image',
			src: colorOldNew,
			alt: 'Old versus new colour: loose colour circles on the left, a primitive brand ramp and semantic action tokens on the right',
			caption: 'Old vs new colour: from loose swatches to a proper colour ramp, with each colour given a role',
			tone: 'light',
		},
		{ type: 'image', src: spacingOldNew, alt: 'Table mapping old margin classes to new spacing tokens xs to lg', caption: 'Spacing: our old classes, matched to a simple token scale', tone: 'light', narrow: true },
		{ type: 'image', src: borderOldNew, alt: 'Table mapping a brand’s old 24–32px corners to radius tokens for action, container and input', caption: 'Radius: one brand’s old values, matched to tokens named by their role', tone: 'light' },

		{ type: 'chapter', number: '03', title: 'The objective' },
		{
			type: 'text',
			label: 'Goal',
			title: 'Build once. Adapt across brands.',
			body: [
				'I wanted one system that could support many brands, without a separate component library for each client. So I treated a brand as a setting on top of a shared base, not as a new design every time.',
			],
		},
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'One source of truth', body: 'We define the basics once, in Figma variables.' },
				{ title: 'Brands through modes', body: 'To change the brand, we switch variables. We don’t copy components.' },
				{ title: 'Consistent behaviour', body: 'Every brand gets the same structure and the same states.' },
				{ title: 'Many contexts', body: 'It has to work across several products and screen sizes.' },
				{ title: 'Fewer repeat decisions', body: 'We reuse what we have instead of making one-offs.' },
				{ title: 'A shared language', body: 'Designers and developers use the same names and the same docs.' },
			],
		},

		{ type: 'chapter', number: '04', title: 'My role' },
		{
			type: 'text',
			label: 'Ownership',
			title: 'Leading the first version from the ground up.',
			body: [
				'I owned this from the start and set the direction. I hired a junior designer, and we worked on it closely, along with developers and other designers. Together we audited the product, set up the foundations and built the components.',
				'We finished the first version in less than a month. I wanted something practical that could grow, not something perfect. After this phase, another senior designer took it further, and a separate team took over the maintenance after launch.',
			],
		},
		{ type: 'image', src: process, alt: 'Process: audit, architecture, foundations, components, documentation, handoff', tone: 'none' },
		{
			type: 'chips',
			label: 'What I covered',
			items: [
				'Interface and brand audit',
				'System structure',
				'Primitive and semantic tokens',
				'Brand modes with Figma variables',
				'Component architecture',
				'Usage documentation',
				'Developer handoff',
				'Validation across brands',
			],
		},

		{ type: 'chapter', number: '05', title: 'The architecture' },
		{
			type: 'text',
			label: 'Key decision',
			title: 'Separate the value from its role.',
			body: [
				'This was the most important decision for me: keep the raw values separate from the job they do. A component never points to a brand colour directly. It points to a role, and the active brand decides the actual value.',
				'Primitives are the raw values: colours, spacing, type, radius and borders, with one mode per brand. Semantic tokens, like color/action/primary or radius/input, say what a value is for. We also started a layout set for things like grid margins, but that stayed a work in progress.',
			],
		},
		{
			type: 'image',
			src: architecture,
			alt: 'Layered diagram: primitive brand value, semantic token, component, product screen, with a real token example for each layer',
			caption: 'The component knows the role, not the brand colour',
			tone: 'none',
		},
		{
			type: 'image',
			src: tokenExample,
			alt: 'Two brands with different primary colours both resolve through color/action/primary, so the same button renders in each brand colour',
			caption: 'A simple example: two brand colours, one token, one button',
			tone: 'none',
		},
		{
			type: 'image',
			src: logicFlow,
			alt: 'Onboarding board showing primitives mapping to semantic tokens, and layout tokens marked work in progress',
			caption: '“How the logic flows” from the system’s onboarding page',
			tone: 'light',
		},
		{
			type: 'image',
			src: semanticColors,
			alt: 'Semantic colour documentation grouped into Action, Front, Surface, Border and Brand roles',
			caption: 'Colours named by what they do, not by how they look',
			tone: 'light',
		},
		{
			type: 'image',
			src: typography,
			alt: 'Typography style table from Display to Caption with size, line height, weight and usage',
			caption: 'One type scale for everyone. Only the font family changes per brand.',
			tone: 'light',
			narrow: true,
		},

		{ type: 'chapter', number: '06', title: 'White-label theming' },
		{
			type: 'text',
			label: 'Approach',
			title: 'One component. Different brand identities.',
			body: [
				'A new brand should never mean building the components again. With Figma variable modes, the same component changes to match each brand. And it’s not only colour. The font, corner radius, container shapes, header style, logos and even some text can change.',
				'We set the mode on the section that holds the screen, never on a single component. So the whole screen changes brand in one go.',
			],
		},
		{ type: 'quote', text: 'The component stays the same. The brand changes.' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: oneToken, alt: 'One button instance branching into three brand versions with different colours and corner radius', caption: 'One button, three brand modes, from the onboarding page' },
				{ src: switchingPreview, alt: 'A preview of input, guest counter, hotel card and AI assistant panel shown in one brand mode', caption: 'The live preview: a set of real components in one brand mode' },
			],
		},
		{
			type: 'image',
			src: brandPalettes,
			alt: 'Primary, secondary and tertiary colour ramps for three anonymised brands',
			caption: 'Each brand is a mode with its own colours, under the same token names',
			tone: 'light',
		},
		{
			type: 'image',
			src: headerMatrix,
			alt: 'The page header for nine anonymised brands across several page types, in light and dark',
			caption: 'One header component, nine brands, light and dark. We don’t set a mode on any header. The section decides.',
			tone: 'light',
		},

		{ type: 'chapter', number: '07', title: 'Flexible components' },
		{
			type: 'text',
			label: 'Components',
			title: 'Flexible, without unnecessary duplication.',
			body: [
				'A component has to work in many places, but it shouldn’t become hard to use. So we built them with variants, states, simple properties and nested parts. In the newer ones, you can also swap the content inside.',
				'The Modal is a good example. We didn’t make a separate component for every case. It’s one component, and you choose the device, type, media, size and alignment. The properties are numbered so the parts inside are easy to find.',
			],
		},
		{
			type: 'image',
			src: modalVariants,
			alt: 'Modal variants: dialogs in several sizes and alignments, bottom sheets, and versions with poster, banner and side images',
			caption: 'Modal: one component where you choose the device, type, media, size and alignment, and place any system component inside',
			tone: 'light',
		},
		{ type: 'image', src: headerLayouts, alt: 'Header documentation showing title bar, search and summary layouts', caption: 'Header: three layouts, and you can switch parts on or off', tone: 'light' },
		{ type: 'image', src: buttonStates, alt: 'Button hierarchies with default, hover, focused, disabled and loading states', caption: 'Button: hierarchies × sizes × states', tone: 'light', narrow: true },

		{ type: 'chapter', number: '08', title: 'Behaviour' },
		{
			type: 'text',
			label: 'Interaction',
			title: 'A system should define how things behave, not just how they look.',
			body: [
				'Things can look the same and still behave differently. So I also contributed to the documentation: when to use a pattern, how it should behave and how it talks to the user.',
				'For messages, we gave each one a clear job. A toast is a quick update that goes away. A tooltip gives extra help when someone asks for it. An inline banner stays until the issue is fixed or closed.',
			],
		},
		{
			type: 'image',
			src: messagesWhich,
			alt: 'Documentation explaining when to use a toast, an inline banner or a tooltip',
			caption: '“Which message do I use?”',
			tone: 'light',
		},
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'Timing', body: 'A toast stays for 4 seconds, or 6 if it has an action. On desktop, it pauses when you hover.' },
				{ title: 'Priority', body: 'We show only one inline banner per area. If there are more, error comes first, then warning, then info.' },
				{ title: 'Accessibility', body: 'We never depend on colour alone. Tooltips also open with the keyboard, and screen readers announce the messages.' },
			],
		},
		{
			type: 'image',
			src: toastBehaviour,
			alt: 'Toast placement and timing on mobile and desktop',
			caption: 'Where a toast shows up, how long it stays and how it closes on each device',
			tone: 'light',
		},
		{ type: 'quote', text: 'Consistency isn’t only about what users see. It’s also about what they experience.' },

		{ type: 'chapter', number: '09', title: 'Across devices and products' },
		{
			type: 'text',
			label: 'Responsive',
			title: 'One system across different contexts.',
			body: [
				'Because the base was shared, we could use the same core components across products and add product-specific ones only where needed. For different devices, some components have separate variants, and others use flexible layouts.',
				'This mattered most for headers, navigation, modals and cards, because they change a lot between mobile and desktop. We didn’t force everything into one flexible component. Where a separate version was clearer, we made one.',
			],
		},
		{
			type: 'image',
			src: headerVariants,
			alt: 'Header variants for mobile and web in title bar, search and summary layouts',
			caption: 'The same header on mobile (left) and web (right)',
			tone: 'light',
		},
		{
			type: 'image',
			src: products,
			alt: 'Diagram: one shared design system feeding three products, two using shared components and one adding adaptations',
			caption: 'How the shared system sits under 2–3 products. This is a simple illustration, not an exact map of each product.',
			tone: 'none',
		},

		{ type: 'chapter', number: '10', title: 'Documentation and handoff' },
		{
			type: 'text',
			label: 'Beyond Figma',
			title: 'Making the system usable by everyone.',
			body: [
				'A design system only helps if designers and developers use it the same way. So we made an onboarding page that explains how it works, and wrote usage rules for each component. The token names gave both teams the same language.',
				'For handoff, we asked developers to use the variables and spacing tokens, not copied values. For example, var(--color-action-primary) instead of a fixed hex code.',
			],
		},
		{
			type: 'image',
			src: handoffRules,
			alt: 'Developer handoff rules: do inspect variables and think in functions; don’t copy hex codes or hard-code spacing',
			caption: 'Our handoff rules for developers, from the onboarding page',
			tone: 'light',
			narrow: true,
		},

		{ type: 'chapter', number: '11', title: 'Validation' },
		{
			type: 'text',
			label: 'Testing',
			title: 'Testing the system beyond single components.',
			body: [
				'It’s easy for a component to look good on its own. I wanted to know if it worked in real screens. So I switched brand modes on shared components, checked real screens, and went through the device versions and states.',
				'Doing this with developers and other designers showed us where the rules weren’t clear, where we needed more flexibility and where the documentation was missing. We kept fixing the structure as we found these gaps.',
			],
		},
		{
			type: 'image',
			src: validation,
			alt: 'The same booking home screen in three anonymised brand modes, each with its own colours and typography',
			caption: 'One home screen, three brand modes. I’ve hidden the logos and hotel content.',
			tone: 'none',
		},

		{ type: 'chapter', number: '12', title: 'Impact' },
		{
			type: 'text',
			label: 'Growth',
			title: 'Ready for the next client, and the one after that.',
			body: [
				'As more clients joined, we didn’t have to start the design again. Each new brand became a new set of values, and the components underneath stayed the same.',
			],
		},
		{
			type: 'impact',
			from: '2',
			to: '10',
			lead: 'brands on one shared design system, in 18 months',
			stats: [
				{ value: 'Build once', text: 'and use the same component across 10 brands' },
				{ value: 'Under 1 month', text: 'to finish the first version' },
				{ value: '350K+ users', text: 'across these brands’ platforms in 2026' },
			],
			timeline: [
				{
					value: '2 brands',
					when: 'Before mid-2025',
					brands: [
						{ name: 'Tawuniya', swatches: ['#C4B5FB', '#A691F9', '#896CF7', '#6B47F5', '#5639C4'] },
						{ name: 'Smiles', swatches: ['#DDB6EE', '#CB91E3', '#B66BD6', '#8C42C6', '#7432A7'] },
					],
				},
				{
					value: '5 brands',
					when: 'End of 2025',
					brands: [
						{ name: 'Amex', swatches: ['#99C5EC', '#66A9E2', '#338CD9', '#006FCF', '#0059A6'] },
						{ name: 'Emirates NBD', swatches: ['#D1E4FA', '#2E83EA', '#1052A2', '#072447', '#062141'] },
						{ name: 'DIB', swatches: ['#A1B2AE', '#738B86', '#44655D', '#153E35', '#11322A'] },
					],
				},
				{
					value: '10 brands',
					when: 'End of 2026',
					brands: [
						{ name: 'Nexi', swatches: ['#BCBDE4', '#9294D3', '#6467C0', '#2D32AA', '#272D86'] },
						{ name: 'QIB', swatches: ['#99D2ED', '#66BBE4', '#33A4DB', '#0075B0', '#005D8C'] },
						{ name: 'Trust Bank', swatches: ['#99D7F2', '#66C3EC', '#33AFE6', '#009DDC', '#007EB0'] },
						{ name: '+ 2 more brands', swatches: ['#DEDEDA', '#C9C9C4', '#B0B0AA', '#94948E', '#7C7C76'] },
					],
				},
			],
			source: 'Brands: modes in our Figma variables, placed by when each platform first had users. Users: Google Analytics, January to December 2026. One person can be counted more than once.',
		},
		{
			type: 'cards',
			columns: 2,
			items: [
				{ title: 'Static styling → variable-driven foundations', body: 'Shared decisions now sit in one place.' },
				{ title: 'Separate brand adaptations → brand modes', body: 'We can change the look without building the components again.' },
				{ title: 'Repeated decisions → semantic rules', body: 'Using the same roles kept the products consistent.' },
				{ title: 'Manual references → shared documentation', body: 'Designers and developers now follow the same names and rules.' },
			],
		},
		{
			type: 'cards',
			label: 'Example',
			title: 'What changed for a single brand update.',
			columns: 2,
			items: [
				{ title: 'Before', body: 'If a brand wanted a new button colour or corner shape, we had to handle the styling separately for that brand.' },
				{ title: 'After', body: 'Now we change the brand’s value once, and every component that uses color/action/primary or radius/action updates with it.' },
			],
		},

		{ type: 'chapter', number: '13', title: 'Lessons' },
		{
			type: 'text',
			label: 'Challenges',
			title: 'Building flexibility without losing control.',
			body: [
				'The hardest part for me was getting the token structure right. If the link between raw values, roles and brands wasn’t clear, it would get messy as we added more brands.',
				'The other hard part was keeping it flexible but still simple. We had brand exceptions, different screen sizes and old designs to deal with. Some of the older patterns and variables stayed alongside the new ones.',
			],
		},
		{
			type: 'insights',
			items: [
				{ title: 'Token architecture needs intent', takeaway: 'How you connect values, roles and components decides whether the system can grow.' },
				{ title: 'Not everything should be customisable', takeaway: 'I learned to decide early what a brand can change and what stays fixed.' },
				{ title: 'Flexibility needs boundaries', takeaway: 'Adding more options doesn’t make a component better. People still have to understand it.' },
				{ title: 'Documentation is part of the product', takeaway: 'The rules and handoff notes matter as much as neat components.' },
				{ title: 'A system is never finished', takeaway: 'Brands and products keep changing, so the system needs regular care.' },
			],
		},

		{ type: 'chapter', number: '14', title: 'What I’d improve' },
		{
			type: 'cards',
			label: 'Next',
			title: 'From a working foundation to a mature system.',
			intro: 'The first version was only the beginning. If I took it further, this is what I’d work on.',
			columns: 2,
			items: [
				{ title: 'Brand exception rules', body: 'I’d make it clearer when a brand can break the shared pattern, and how.' },
				{ title: 'Simpler configuration', body: 'I’d cut down the options on the most complex components and remove the old variables.' },
				{ title: 'Documentation standards', body: 'I’d set up a clear way to contribute, so the docs always match the variables.' },
				{ title: 'Accessibility checks', body: 'I’d check contrast and states for every brand palette, and set standard responsive rules.' },
			],
		},
		{ type: 'quote', text: 'The goal was never to make every brand look the same. It was to make every brand easier to support.' },
	],
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
