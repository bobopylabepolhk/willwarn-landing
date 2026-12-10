export interface RevealOptions {
	delay?: number;
}

const REVEAL_CLASS_READY = 'reveal-ready';
const REVEAL_CLASS_VISIBLE = 'reveal-visible';

let sharedObserver: IntersectionObserver | null = null;
const pendingElements = new WeakMap<Element, { delay: number }>();

function showElement(el: Element) {
	if (!(el instanceof HTMLElement)) return;
	const meta = pendingElements.get(el);
	if (meta && meta.delay > 0) {
		el.style.transitionDelay = `${meta.delay}ms`;
	}
	el.classList.add(REVEAL_CLASS_VISIBLE);
	el.addEventListener(
		'transitionend',
		() => {
			el.style.willChange = 'auto';
			el.style.transitionDelay = '';
		},
		{ once: true }
	);
	pendingElements.delete(el);
	sharedObserver?.unobserve(el);
}

function getObserver(): IntersectionObserver {
	if (!sharedObserver) {
		sharedObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						showElement(entry.target);
					}
				}
			},
			{
				rootMargin: '0px 0px -6% 0px',
				threshold: 0.08
			}
		);
	}
	return sharedObserver;
}

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (typeof window === 'undefined') return {};

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion) return {};

	const rect = node.getBoundingClientRect();
	if (rect.top <= window.innerHeight * 0.96) {
		// Already in initial viewport — keep immediately visible
		return {};
	}

	const isMobile = window.matchMedia('(max-width: 640px)').matches;
	const delay = isMobile ? Math.min(options.delay ?? 0, 120) : (options.delay ?? 0);

	pendingElements.set(node, { delay });
	node.style.willChange = 'transform, opacity';
	node.classList.add(REVEAL_CLASS_READY);

	const observer = getObserver();
	observer.observe(node);

	return {
		destroy() {
			pendingElements.delete(node);
			sharedObserver?.unobserve(node);
			node.style.willChange = '';
			node.style.transitionDelay = '';
		}
	};
}
