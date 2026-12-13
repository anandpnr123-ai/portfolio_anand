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
		'Leading the first version of a white-label design system for a travel booking platform, so one set of components could serve several client brands and products without separate design implementations.',
	heroImage: {
		src: hero,
		alt: 'The same search input and button shown in three brand modes, each with a different colour and corner radius',
	},
	heroTone: '#ecebe7',
	facts: [
		{ label: 'Role', value: 'Design system lead · first version' },
		{ label: 'Team', value: 'Me + a junior designer, with developers and designers' },
		{ label: 'Scale', value: '5–7 client brands · 2–3 products' },
		{ label: 'Platforms', value: 'Mobile · Web · Tablet' },
	],
	tldr: {
		problem:
			'Every client brand had its own look, but the product underneath was the same. Static styles and manual decisions made each change slow and inconsistent.',
		solution:
			'A token-driven system in Figma: brand values live in variable modes, and shared components use semantic tokens, so one component adapts to every brand.',
		outcome:
			'A shared foundation used in production across client brands and products, with clearer handoff and less duplicated design work. Outcomes were qualitative.',
	},
	blocks: [
		{ type: 'chapter', number: '01', title: 'Overview' },
		{
			type: 'text',
			label: 'Context',
			title: 'Beyond reusable components.',
			body: [
				'Unravel’s platform served several client brands, each with its own visual identity and product needs. As the ecosystem grew, keeping them consistent got harder: styling, design decisions and components had to be managed again for every brand.',
				'The challenge was to build a common foundation that could carry different brand identities while keeping the product experience the same underneath. I started the design-system initiative and led its first version.',
			],
		},
		{
			type: 'image',
			src: ecosystem,
			alt: 'Diagram: client brands feed into one shared design system, which serves mobile, web and tablet across several products',
			caption: 'Many brands, one foundation, several products and platforms. Client brands are anonymised throughout.',
			tone: 'none',
		},

		{ type: 'chapter', number: '02', title: 'The challenge' },
		{
			type: 'text',
			label: 'Problem',
			title: 'Different identities. One product foundation.',
			body: [
				'Each client had its own brand guidelines and expectations, but the product shared the same patterns and functional needs. The existing approach relied on static styles, manual decisions and documentation in separate documents.',
				'A change to a shared component could mean repeating the same update across several implementations. The products didn’t need to look identical. They needed the same structure and behaviour, with each client’s identity on top.',
			],
		},
		{
			type: 'cards',
			columns: 2,
			numbered: true,
			items: [
				{ title: 'Fragmented styling', body: 'Brand-specific styles and hard-coded values made central changes difficult.' },
				{ title: 'Limited reuse', body: 'Separate implementations duplicated work and slowed down shared improvements.' },
				{ title: 'Inconsistent decisions', body: 'Spacing, type, components and interactions drifted between products and brands.' },
				{ title: 'Scaling complexity', body: 'Every new brand or product requirement added more to maintain by hand.' },
			],
		},
		{
			type: 'image',
			src: colorOldNew,
			alt: 'Old versus new colour: loose colour circles on the left, a primitive brand ramp and semantic action tokens on the right',
			caption: 'Old vs new colour: from loose swatches to a primitive ramp that semantic roles point to',
			tone: 'light',
		},
		{ type: 'image', src: spacingOldNew, alt: 'Table mapping old margin classes to new spacing tokens xs to lg', caption: 'Spacing: utility classes mapped to a token scale', tone: 'light', narrow: true },
		{ type: 'image', src: borderOldNew, alt: 'Table mapping a brand’s old 24–32px corners to radius tokens for action, container and input', caption: 'Radius: one brand’s old values mapped to semantic radius tokens', tone: 'light' },

		{ type: 'chapter', number: '03', title: 'The objective' },
		{
			type: 'text',
			label: 'Goal',
			title: 'Build once. Adapt across brands.',
			body: [
				'The aim was one central system that could support many brands without a separate component library per client. I treated brands as controlled configuration on top of a shared foundation, not as independent design implementations.',
			],
		},
		{
			type: 'cards',
			columns: 3,
			items: [
				{ title: 'One source of truth', body: 'Foundations defined once, in Figma variables.' },
				{ title: 'Brands through modes', body: 'Identities change through variables, not component copies.' },
				{ title: 'Consistent behaviour', body: 'The same structure and states for every brand.' },
				{ title: 'Many contexts', body: 'Support for several products and screen sizes.' },
				{ title: 'Fewer repeat decisions', body: 'Reusable components and patterns instead of one-offs.' },
				{ title: 'A shared language', body: 'Clear docs and token names for designers and developers.' },
			],
		},

		{ type: 'chapter', number: '04', title: 'My role' },
		{
			type: 'text',
			label: 'Ownership',
			title: 'Leading the first version from the ground up.',
			body: [
				'I took primary ownership of the initiative and set its direction, working closely with a junior designer I hired and collaborating with developers and other designers. Together we audited the existing product, structured the foundations and built a reusable component architecture.',
				'The first version took less than a month, with the focus on a practical foundation that could grow. Another senior designer developed the system further after this phase, and a separate team took over maintenance after launch.',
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
				'The most important decision was to keep raw design values apart from the roles they play in the interface. Components never point at a brand colour directly. They point at a role, and the active brand mode decides the value.',
				'Primitives hold the raw values: colour ramps, spacing, type, radius and borders, with one mode per brand. Semantic tokens such as color/action/primary or radius/input describe what a value is for. A layout collection for device-dependent values such as grid margins was started but stayed a work in progress.',
			],
		},
		{
			type: 'image',
			src: architecture,
			alt: 'Layered diagram: primitive brand value, semantic token, component, product screen, with a real token example for each layer',
			caption: 'Components understand the role of a value, not the brand value itself',
			tone: 'none',
		},
		{
			type: 'image',
			src: tokenExample,
			alt: 'Two brands with different primary colours both resolve through color/action/primary, so the same button renders in each brand colour',
			caption: 'A worked example: two brand colours, one semantic token, one button component',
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
			caption: 'Semantic colour roles, named by function rather than by appearance',
			tone: 'light',
		},
		{
			type: 'image',
			src: typography,
			alt: 'Typography style table from Display to Caption with size, line height, weight and usage',
			caption: 'A shared type scale. The font family itself is a variable that changes per brand.',
			tone: 'light',
			narrow: true,
		},

		{ type: 'chapter', number: '06', title: 'White-label theming' },
		{
			type: 'text',
			label: 'Approach',
			title: 'One component. Different brand identities.',
			body: [
				'Brand customisation should never mean rebuilding components. With Figma variable modes, the same component adapts to each brand. A mode can change more than colour: font family, button and input radius, container shapes, header treatment, logos and even brand-specific text.',
				'Modes are set on the section that holds a screen, never on a component, so a whole screen switches brand at once.',
			],
		},
		{ type: 'quote', text: 'The component stays the same. The brand changes.' },
		{
			type: 'gallery',
			columns: 2,
			items: [
				{ src: oneToken, alt: 'One button instance branching into three brand versions with different colours and corner radius', caption: 'One button, three brand modes, from the onboarding page' },
				{ src: switchingPreview, alt: 'A preview of input, guest counter, hotel card and AI assistant panel shown in one brand mode', caption: 'The live switching preview: a set of real components in one brand mode' },
			],
		},
		{
			type: 'image',
			src: brandPalettes,
			alt: 'Primary, secondary and tertiary colour ramps for three anonymised brands',
			caption: 'Each brand is a mode with its own ramps under the same token path',
			tone: 'light',
		},
		{
			type: 'image',
			src: headerMatrix,
			alt: 'The page header for nine anonymised brands across several page types, in light and dark',
			caption: 'One header component, nine brands, light and dark. No header has a mode set: the section decides.',
			tone: 'light',
		},

		{ type: 'chapter', number: '07', title: 'Flexible components' },
		{
			type: 'text',
			label: 'Components',
			title: 'Flexible, without unnecessary duplication.',
			body: [
				'A reusable component has to fit many product contexts without becoming hard to configure. Components were built from variants and states, configurable properties, nested parts and, in newer ones, swappable content slots.',
				'The Modal is a good example. Instead of a separate component for every combination, one component is set by device, type, media, size and alignment, with numbered properties for its internal parts.',
			],
		},
		{
			type: 'image',
			src: modalVariants,
			alt: 'Modal variants: dialogs in several sizes and alignments, bottom sheets, and versions with poster, banner and side images',
			caption: 'Modal: one component set by device, type, media, size and alignment, with a content slot for any system component',
			tone: 'light',
		},
		{ type: 'image', src: headerLayouts, alt: 'Header documentation showing title bar, search and summary layouts', caption: 'Header: three layouts, with parts switched on or off', tone: 'light' },
		{ type: 'image', src: buttonStates, alt: 'Button hierarchies with default, hover, focused, disabled and loading states', caption: 'Button: hierarchies × sizes × states', tone: 'light', narrow: true },

		{ type: 'chapter', number: '08', title: 'Behaviour' },
		{
			type: 'text',
			label: 'Interaction',
			title: 'A system should define how things behave, not just how they look.',
			body: [
				'Visual consistency alone doesn’t create a consistent experience. I contributed to documentation that explains when to use a pattern, how it behaves and how it communicates with users.',
				'Feedback patterns were split by purpose. A toast is temporary system feedback. A tooltip gives extra context when a user asks for it. An inline banner stays until the issue is fixed or dismissed.',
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
				{ title: 'Timing', body: 'A toast stays 4 seconds, or 6 with an action, and pauses while hovered on desktop.' },
				{ title: 'Priority', body: 'One inline banner per area. If there are more, error shows first, then warning, then info.' },
				{ title: 'Accessibility', body: 'Colour is never the only signal, tooltips open on keyboard focus, and messages are announced to screen readers.' },
			],
		},
		{
			type: 'image',
			src: toastBehaviour,
			alt: 'Toast placement and timing on mobile and desktop',
			caption: 'Where a toast appears, how long it stays and how it closes, per device',
			tone: 'light',
		},
		{ type: 'quote', text: 'Consistency isn’t only about what users see. It’s also about what they experience.' },

		{ type: 'chapter', number: '09', title: 'Across devices and products' },
		{
			type: 'text',
			label: 'Responsive',
			title: 'One system across different contexts.',
			body: [
				'Shared foundations let core components and principles carry across products, with product-specific patterns added where needed. Components handled devices in two ways: some have device variants, others use configurable layouts and visibility.',
				'This mattered most for headers, navigation, modals and cards, where mobile and desktop differ a lot. Not every component is fluid through one configuration. Some patterns use separate device structures where that was clearer.',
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
			caption: 'How the shared system sits under 2–3 products. Illustrative structure, not a map of each product’s implementation.',
			tone: 'none',
		},

		{ type: 'chapter', number: '10', title: 'Documentation and handoff' },
		{
			type: 'text',
			label: 'Beyond Figma',
			title: 'Making the system usable by everyone.',
			body: [
				'A design system is only useful when designers and developers apply it the same way. An onboarding page explains the architecture, each component has usage rules, and semantic token names give both teams a shared language.',
				'Handoff guidance asked developers to use CSS variables and spacing tokens rather than copied values. For example, var(--color-action-primary) instead of a hard-coded hex value.',
			],
		},
		{
			type: 'image',
			src: handoffRules,
			alt: 'Developer handoff rules: do inspect variables and think in functions; don’t copy hex codes or hard-code spacing',
			caption: 'Developer handoff rules from the onboarding page',
			tone: 'light',
			narrow: true,
		},

		{ type: 'chapter', number: '11', title: 'Validation' },
		{
			type: 'text',
			label: 'Testing',
			title: 'Testing the system beyond single components.',
			body: [
				'The system had to hold up across brands, components and product contexts, not only in isolated examples. I switched brand modes on shared components, reviewed real interface previews, and checked device variants and interaction states.',
				'Working with developers and other designers, this showed where the system needed clearer rules, more flexible configuration or more documentation, and the architecture was refined as limits appeared.',
			],
		},
		{
			type: 'image',
			src: validation,
			alt: 'The same booking home screen in three anonymised brand modes, each with its own colours and typography',
			caption: 'One home screen, three brand modes. Logos and hotel content are hidden.',
			tone: 'none',
		},

		{ type: 'chapter', number: '12', title: 'Outcomes' },
		{
			type: 'text',
			label: 'Impact',
			title: 'A more consistent foundation for a growing product.',
			body: [
				'The first version gave the team a shared way to handle several client brands and products. Results were observed in day-to-day work. No formal measurement was done.',
			],
		},
		{
			type: 'cards',
			columns: 2,
			items: [
				{ title: 'Static styling → variable-driven foundations', body: 'Shared decisions now live in one place.' },
				{ title: 'Separate brand adaptations → brand modes', body: 'Visual changes without rebuilding components.' },
				{ title: 'Repeated decisions → semantic rules', body: 'Common roles kept experiences consistent across products.' },
				{ title: 'Manual references → shared documentation', body: 'Token names and handoff rules aligned design and engineering.' },
			],
		},
		{
			type: 'cards',
			label: 'Example',
			title: 'What changed for a single brand update.',
			columns: 2,
			items: [
				{ title: 'Before', body: 'A brand-specific change, such as a new button colour or corner shape, meant separate styling decisions for that brand’s implementation.' },
				{ title: 'After', body: 'The same Button adapts through the active brand mode. Changing the brand’s values updates every component that uses color/action/primary or radius/action.' },
			],
		},

		{ type: 'chapter', number: '13', title: 'Lessons' },
		{
			type: 'text',
			label: 'Challenges',
			title: 'Building flexibility without losing control.',
			body: [
				'The hardest part was getting the token architecture right. The relationship between primitive, semantic and brand values had to stay clear, or it would become hard to maintain as brands were added.',
				'The other was balancing flexibility with simplicity. Brand exceptions, responsive behaviour and legacy implementations all needed careful handling, and some older patterns and variables remained alongside the new ones.',
			],
		},
		{
			type: 'insights',
			items: [
				{ title: 'Token architecture needs intent', takeaway: 'The link between raw values, roles and components decides long-term scalability.' },
				{ title: 'Not everything should be customisable', takeaway: 'A good white-label system defines what can change and what stays fixed.' },
				{ title: 'Flexibility needs boundaries', takeaway: 'More variants and properties don’t make a component better. Configuration must stay understandable.' },
				{ title: 'Documentation is part of the product', takeaway: 'Usage rules and handoff guidance matter as much as tidy components.' },
				{ title: 'A system is never finished', takeaway: 'As brands and products change, it needs ongoing refinement and governance.' },
			],
		},

		{ type: 'chapter', number: '14', title: 'What I’d improve' },
		{
			type: 'cards',
			label: 'Next',
			title: 'From a working foundation to a mature system.',
			intro: 'The first version is only the beginning. Its long-term value comes from how well it evolves with the products.',
			columns: 2,
			items: [
				{ title: 'Brand exception rules', body: 'Clearer rules for when and how a brand may break the shared pattern.' },
				{ title: 'Simpler configuration', body: 'Fewer, clearer properties on the most complex components, and retiring legacy variables.' },
				{ title: 'Documentation standards', body: 'Contribution and governance practices so docs stay in sync with the variables.' },
				{ title: 'Accessibility checks', body: 'Systematic contrast and state checks across every brand palette, plus standard responsive rules.' },
			],
		},
		{ type: 'quote', text: 'The goal was never to make every brand look the same. It was to make every brand easier to support.' },
	],
	next: { title: 'Just walk. Listen. Explore', href: '/work/audioguide' },
};
