import gsap from 'gsap';

export type Theme = 'dark' | 'light';

interface ViewTransitionLike {
	ready: Promise<void>;
	finished: Promise<void>;
}

type DocumentWithVT = Document & {
	startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

let activeClipAnim: Animation | null = null;
let activeTimeline: gsap.core.Timeline | null = null;
let activeShimmer: HTMLDivElement | null = null;

function cleanupFallbackShimmer() {
	if (activeTimeline) {
		activeTimeline.kill();
		activeTimeline = null;
	}
	if (activeShimmer) {
		activeShimmer.remove();
		activeShimmer = null;
	}
}

function getTransitionOrigin(originEl?: HTMLElement | null): { x: number; y: number; maxR: number } {
	const vw = window.innerWidth;
	const vh = window.innerHeight;

	let x = vw - 48;
	let y = 36;

	if (originEl) {
		const rect = originEl.getBoundingClientRect();
		if (rect.width > 0 && rect.height > 0) {
			x = rect.left + rect.width / 2;
			y = rect.top + rect.height / 2;
		}
	}

	const maxR = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
	return { x, y, maxR };
}

function runEmberShimmerFallback(
	nextTheme: Theme,
	x: number,
	y: number,
	maxR: number,
	applyTheme: (theme: Theme) => void | Promise<void>
): Promise<void> {
	cleanupFallbackShimmer();

	return new Promise((resolve) => {
		const shimmer = document.createElement('div');
		shimmer.className = 'ww-theme-shimmer';

		Object.assign(shimmer.style, {
			position: 'fixed',
			inset: '0',
			zIndex: '9999',
			pointerEvents: 'none',
			background: `radial-gradient(circle at ${x}px ${y}px, rgba(234, 88, 12, 0.16) 0%, transparent 56%)`,
			clipPath: `circle(0px at ${x}px ${y}px)`,
			opacity: '1',
			willChange: 'clip-path, opacity'
		});

		document.body.appendChild(shimmer);
		activeShimmer = shimmer;

		void Promise.resolve(applyTheme(nextTheme)).then(() => {
			const tl = gsap.timeline({
				onComplete: () => {
					if (activeShimmer === shimmer) {
						shimmer.remove();
						activeShimmer = null;
					}
					activeTimeline = null;
					resolve();
				}
			});

			activeTimeline = tl;

			tl.to(shimmer, {
				clipPath: `circle(${maxR}px at ${x}px ${y}px)`,
				duration: 0.45,
				ease: 'power3.out'
			}).to(
				shimmer,
				{
					opacity: 0,
					duration: 0.3,
					ease: 'power2.out'
				},
				'-=0.18'
			);
		});
	});
}

export async function animateThemeSwitch(
	nextTheme: Theme,
	originEl: HTMLElement | null | undefined,
	applyTheme: (theme: Theme) => void | Promise<void>
): Promise<void> {
	if (typeof window === 'undefined') {
		await applyTheme(nextTheme);
		return;
	}

	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) {
		await applyTheme(nextTheme);
		return;
	}

	if (activeClipAnim) {
		try {
			activeClipAnim.cancel();
		} catch {
			// Ignore if already settled
		}
		activeClipAnim = null;
	}
	cleanupFallbackShimmer();

	const { x, y, maxR } = getTransitionOrigin(originEl);
	const doc = document as DocumentWithVT;

	if (typeof doc.startViewTransition === 'function') {
		const root = document.documentElement;
		root.dataset.themeTransition = nextTheme === 'light' ? 'to-light' : 'to-dark';

		try {
			const vt = doc.startViewTransition(async () => {
				await applyTheme(nextTheme);
			});

			await vt.ready;

			const clipAnim = root.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${maxR}px at ${x}px ${y}px)`
					]
				},
				{
					duration: 700,
					easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
					fill: 'both',
					pseudoElement: '::view-transition-new(root)'
				}
			);

			activeClipAnim = clipAnim;

			await Promise.all([
				clipAnim.finished.catch(() => {}),
				vt.finished.catch(() => {})
			]);
		} catch {
			await runEmberShimmerFallback(nextTheme, x, y, maxR, applyTheme);
		} finally {
			activeClipAnim = null;
			delete root.dataset.themeTransition;
		}
		return;
	}

	await runEmberShimmerFallback(nextTheme, x, y, maxR, applyTheme);
}
