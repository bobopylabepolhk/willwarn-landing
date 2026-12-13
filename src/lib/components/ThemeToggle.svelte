<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import { themeState, toggleTheme, type Theme } from '$lib/stores/theme.svelte';

	let buttonEl: HTMLButtonElement | undefined = $state();
	let mounted = false;
	let lastTheme: Theme | null = null;
	let iconTimeline: gsap.core.Timeline | null = null;

	const isLight = $derived(themeState.current === 'light');
	const ariaLabel = $derived(
		isLight ? 'Переключить на темную тему' : 'Переключить на светлую тему'
	);

	function applyRestingIconState(theme: Theme) {
		if (!buttonEl) return;
		const sunCore = buttonEl.querySelector('.tt-sun-core');
		const sunRays = buttonEl.querySelectorAll('.tt-sun-ray');
		const moonGroup = buttonEl.querySelector('.tt-moon');
		const halo = buttonEl.querySelector('.tt-halo');

		if (theme === 'light') {
			// In light mode, show moon cue (switch to dark) or sun?
			// Show the active celestial emblem: bright solar disc in light theme, crescent moon in dark theme.
			gsap.set(sunCore, { scale: 1, opacity: 1, transformOrigin: '50% 50%' });
			gsap.set(sunRays, { scale: 1, opacity: 1, transformOrigin: '12px 12px' });
			gsap.set(moonGroup, { scale: 0.45, opacity: 0, rotation: -35, transformOrigin: '50% 50%' });
		} else {
			gsap.set(sunCore, { scale: 0.45, opacity: 0, transformOrigin: '50% 50%' });
			gsap.set(sunRays, { scale: 0.35, opacity: 0, transformOrigin: '12px 12px' });
			gsap.set(moonGroup, { scale: 1, opacity: 1, rotation: 0, transformOrigin: '50% 50%' });
		}
		if (halo) {
			gsap.set(halo, { scale: 0.85, opacity: 0, transformOrigin: '50% 50%' });
		}
	}

	function animateIconMorph(nextTheme: Theme) {
		if (!buttonEl) return;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) {
			applyRestingIconState(nextTheme);
			return;
		}

		if (iconTimeline) {
			iconTimeline.kill();
			iconTimeline = null;
		}

		const sunGroup = buttonEl.querySelector('.tt-sun');
		const sunCore = buttonEl.querySelector('.tt-sun-core');
		const sunRays = buttonEl.querySelectorAll('.tt-sun-ray');
		const moonGroup = buttonEl.querySelector('.tt-moon');
		const halo = buttonEl.querySelector('.tt-halo');

		const tl = gsap.timeline({
			onComplete: () => {
				iconTimeline = null;
			}
		});
		iconTimeline = tl;

		// Tactile spring press on button
		tl.fromTo(
			buttonEl,
			{ scale: 0.9 },
			{ scale: 1, duration: 0.46, ease: 'back.out(2.4)', clearProps: 'transform' },
			0
		);

		// Thermal ember aura pulse
		if (halo) {
			tl.fromTo(
				halo,
				{ scale: 0.65, opacity: 0.85 },
				{ scale: 1.55, opacity: 0, duration: 0.56, ease: 'power3.out' },
				0
			);
		}

		if (nextTheme === 'light') {
			tl.to(
				moonGroup,
				{
					scale: 0.4,
					opacity: 0,
					rotation: 42,
					duration: 0.26,
					ease: 'power2.in'
				},
				0
			)
				.fromTo(
					sunGroup,
					{ rotation: -45, transformOrigin: '50% 50%' },
					{ rotation: 0, duration: 0.58, ease: 'power3.out' },
					0.1
				)
				.to(
					sunCore,
					{
						scale: 1,
						opacity: 1,
						duration: 0.38,
						ease: 'back.out(2)'
					},
					0.12
				)
				.to(
					sunRays,
					{
						scale: 1,
						opacity: 1,
						duration: 0.34,
						stagger: 0.024,
						ease: 'back.out(2.2)'
					},
					0.16
				);
		} else {
			tl.to(
				sunRays,
				{
					scale: 0.3,
					opacity: 0,
					duration: 0.2,
					stagger: 0.015,
					ease: 'power2.in'
				},
				0
			)
				.to(
					sunCore,
					{
						scale: 0.4,
						opacity: 0,
						duration: 0.24,
						ease: 'power2.in'
					},
					0.04
				)
				.fromTo(
					moonGroup,
					{ scale: 0.45, opacity: 0, rotation: -48 },
					{
						scale: 1,
						opacity: 1,
						rotation: 0,
						duration: 0.5,
						ease: 'back.out(1.8)'
					},
					0.14
				);
		}
	}

	onMount(() => {
		lastTheme = themeState.current;
		applyRestingIconState(lastTheme);
		mounted = true;

		return () => {
			if (iconTimeline) {
				iconTimeline.kill();
				iconTimeline = null;
			}
		};
	});

	$effect(() => {
		const theme = themeState.current;
		if (!mounted || theme === lastTheme) return;
		lastTheme = theme;
		animateIconMorph(theme);
	});

	function handleClick() {
		if (themeState.isTransitioning) return;
		void toggleTheme(buttonEl);
	}
</script>

<button
	bind:this={buttonEl}
	type="button"
	class="theme-toggle"
	aria-label={ariaLabel}
	aria-pressed={isLight}
	title={ariaLabel}
	onclick={handleClick}
>
	<span class="tt-halo" aria-hidden="true"></span>
	<svg
		class="theme-toggle__icon"
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
	>
		<g class="tt-sun">
			<circle class="tt-sun-core" cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8" />
			<g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
				<line class="tt-sun-ray" x1="12" y1="2.2" x2="12" y2="4.4" />
				<line class="tt-sun-ray" x1="18.93" y1="5.07" x2="17.37" y2="6.63" />
				<line class="tt-sun-ray" x1="21.8" y1="12" x2="19.6" y2="12" />
				<line class="tt-sun-ray" x1="18.93" y1="18.93" x2="17.37" y2="17.37" />
				<line class="tt-sun-ray" x1="12" y1="21.8" x2="12" y2="19.6" />
				<line class="tt-sun-ray" x1="5.07" y1="18.93" x2="6.63" y2="17.37" />
				<line class="tt-sun-ray" x1="2.2" y1="12" x2="4.4" y2="12" />
				<line class="tt-sun-ray" x1="5.07" y1="5.07" x2="6.63" y2="6.63" />
			</g>
		</g>

		<g class="tt-moon">
			<path
				d="M20.35 14.35A8.5 8.5 0 0 1 9.65 3.65a8.5 8.5 0 1 0 10.7 10.7Z"
				stroke="currentColor"
				stroke-width="1.8"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</g>
	</svg>
</button>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.theme-toggle {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		padding: 0;
		background-color: $bg-control;
		color: $text-primary;
		border: 1px solid $border-subtle;
		border-radius: $radius-sm;
		cursor: pointer;
		flex-shrink: 0;
		transition:
			background-color $duration-fast $ease-out,
			border-color $duration-fast $ease-out,
			color $duration-fast $ease-out;

		&:hover {
			background-color: $bg-hover;
			border-color: $accent-ember-border;
			color: $accent-ember-text;
		}

		&__icon {
			position: relative;
			z-index: 1;
		}
	}

	.tt-halo {
		position: absolute;
		inset: -1px;
		border-radius: inherit;
		border: 1.5px solid $theme-ring-color;
		opacity: 0;
		pointer-events: none;
	}
</style>
