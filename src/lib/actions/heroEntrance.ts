import gsap from 'gsap';

export function heroEntrance(node: HTMLElement) {
	if (typeof window === 'undefined') return {};

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion) return {};

	const isMobile = window.matchMedia('(max-width: 640px)').matches;

	const ctx = gsap.context(() => {
		const backdropImg = node.querySelector('.hero__backdrop img, .page-hero__backdrop img');
		const heading = node.querySelector('h1');
		const lead = node.querySelector('.hero__lead, .page-hero__lead');
		const cta = node.querySelector('.btn-primary');

		const items = [heading, lead, cta].filter((el): el is HTMLElement => Boolean(el));

		if (backdropImg) {
			gsap.fromTo(
				backdropImg,
				{ scale: isMobile ? 1.02 : 1.045, opacity: 0.72 },
				{
					scale: 1,
					opacity: 1,
					duration: isMobile ? 0.85 : 1.1,
					ease: 'power3.out',
					clearProps: 'transform,opacity'
				}
			);
		}

		if (items.length > 0) {
			gsap.fromTo(
				items,
				{
					y: isMobile ? 18 : 26,
					opacity: 0
				},
				{
					y: 0,
					opacity: 1,
					duration: isMobile ? 0.62 : 0.76,
					stagger: isMobile ? 0.07 : 0.09,
					delay: 0.05,
					ease: 'power3.out',
					clearProps: 'transform,opacity'
				}
			);
		}
	}, node);

	return {
		destroy() {
			ctx.revert();
		}
	};
}
