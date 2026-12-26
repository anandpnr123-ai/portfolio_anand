import type { ImageMetadata } from 'astro';

/*
 * Case study template — content types.
 * Each case study is one data file (see src/data/case-studies/).
 * Add blocks in any order; leave out what a project doesn't have.
 */

export type Img = { src: ImageMetadata; alt: string; caption?: string };

export type Block =
	/** Big numbered chapter heading, e.g. "01 · The problem" */
	| { type: 'chapter'; number: string; title: string; /** Light grey band behind this chapter, until the next one */ band?: boolean }
	/** Label on the left, heading + paragraphs on the right */
	| { type: 'text'; label?: string; title?: string; body: string[] }
	/** Grid of cards (problems, principles, outcomes…) */
	| {
			type: 'cards';
			label?: string;
			title?: string;
			intro?: string;
			items: { title: string; body: string }[];
			numbered?: boolean;
			columns?: 2 | 3;
	  }
	/** Findings with a highlighted key takeaway each */
	| {
			type: 'insights';
			label?: string;
			title?: string;
			items: { title: string; takeaway: string }[];
	  }
	/** Single large image. tone sets the frame background. */
	| ({ type: 'image'; tone?: 'light' | 'dark' | 'none'; narrow?: boolean } & Img)
	/** Several images side by side */
	| { type: 'gallery'; items: Img[]; columns?: 2 | 3 | 4; caption?: string }
	/** Pull quote */
	| { type: 'quote'; text: string; by?: string }
	/** Numbered steps with an image each (user journey, flows) */
	| {
			type: 'steps';
			label?: string;
			title?: string;
			intro?: string;
			items: { title: string; body: string; image?: Img }[];
	  }
	/** Small tags (methods, tools, traits) */
	| { type: 'chips'; label?: string; title?: string; body?: string; items: string[] }
	/** Growth headline, supporting figures and a brand timeline. swatches: hex colours from each brand's ramp */
	| {
			type: 'impact';
			from: string;
			to: string;
			lead: string;
			stats: { value: string; text: string }[];
			timeline: { value: string; when: string; brands: { name: string; swatches: string[]; /** Kept out of the strip near the top */ unnamed?: boolean }[] }[];
			source?: string;
	  }
	/** Buttons to prototypes / files */
	| { type: 'links'; label?: string; title?: string; items: { label: string; href: string }[] };

export type CaseStudy = {
	slug: string;
	eyebrow: string;
	title: string;
	summary: string;
	heroImage: Img;
	heroTone?: string; // CSS colour behind the hero image
	theme?: 'dark'; // Black page for case studies whose screens are dark
	heroRatio?: string; // CSS aspect-ratio, for hero images that should fill the frame
	facts: { label: string; value: string }[];
	/** Short result near the top. Draws the brand ramps from the impact block and links to it */
	growth?: {
		title: string;
		body: string;
		start: string;
		since: string;
		/** Clients designed for outside this system, shown as their own group */
		also?: { name: string; swatches: string[] }[];
	};
	tldr?: { problem: string; solution: string; outcome: string };
	blocks: Block[];
	pdf?: string; // optional full document link
	next?: { title: string; href: string };
	/** Interactive demo: end-of-page card plus a sticky bar shown from chapter `from` onwards */
	demo?: { href: string; title: string; body: string; from?: string };
};
