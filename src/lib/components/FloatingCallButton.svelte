<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import { SITE_CONFIG } from '$lib/config/site';

	let rootEl: HTMLAnchorElement | undefined = $state();

	onMount(() => {
		if (!rootEl) return;

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) return;

		let showingLogo = false;
		let intervalId: number | undefined;

		const ctx = gsap.context(() => {
			const phoneEl = '.fc-phone';
			const wwEl = '.fc-ww';
			const arc1El = '.fc-arc-1';
			const arc2El = '.fc-arc-2';

			gsap.set(phoneEl, {
				transformOrigin: '50% 50%',
				opacity: 1,
				scale: 1,
				rotation: 0
			});
			gsap.set(wwEl, {
				transformOrigin: '50% 50%',
				opacity: 0,
				scale: 0.76,
				y: 3
			});
			gsap.set([arc1El, arc2El], {
				strokeDasharray: 18,
				strokeDashoffset: 18,
				opacity: 0
			});

			const playSignalWaves = () => {
				gsap
					.timeline()
					.set([arc1El, arc2El], { strokeDashoffset: 18, opacity: 0 })
					.to(arc1El, {
						strokeDashoffset: 0,
						opacity: 0.95,
						duration: 0.45,
						ease: 'power2.out'
					})
					.to(
						arc2El,
						{
							strokeDashoffset: 0,
							opacity: 0.7,
							duration: 0.45,
							ease: 'power2.out'
						},
						'-=0.25'
					);
			};

			playSignalWaves();

			intervalId = window.setInterval(() => {
				if (!showingLogo) {
					showingLogo = true;
					gsap
						.timeline()
						.to([arc1El, arc2El], {
							opacity: 0,
							duration: 0.22,
							ease: 'power2.in'
						})
						.to(
							phoneEl,
							{
								opacity: 0,
								scale: 0.72,
								rotation: -18,
								duration: 0.48,
								ease: 'power3.inOut'
							},
							'-=0.08'
						)
						.to(
							wwEl,
							{
								opacity: 1,
								scale: 1,
								y: 0,
								duration: 0.52,
								ease: 'power3.out'
							},
							'-=0.26'
						);
				} else {
					showingLogo = false;
					gsap
						.timeline()
						.to(wwEl, {
							opacity: 0,
							scale: 0.76,
							y: -3,
							duration: 0.45,
							ease: 'power3.inOut'
						})
						.to(
							phoneEl,
							{
								opacity: 1,
								scale: 1,
								rotation: 0,
								duration: 0.52,
								ease: 'power3.out'
							},
							'-=0.24'
						)
						.add(playSignalWaves, '-=0.15');
				}
			}, 4500);
		}, rootEl);

		return () => {
			if (intervalId !== undefined) {
				window.clearInterval(intervalId);
			}
			ctx.revert();
		};
	});
</script>

<a
	bind:this={rootEl}
	class="floating-call"
	href={SITE_CONFIG.phoneHref}
	aria-label="Позвонить в Willwarm: {SITE_CONFIG.phoneDisplay}"
>
	<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
		<!-- Phone handset + signal waves -->
		<g class="fc-phone">
			<path
				d="M8.55 6.8H11.65C12.22 6.8 12.71 7.21 12.81 7.77L13.5 11.5C13.58 11.95 13.38 12.41 13 12.66L11.2 13.86C12.34 16.21 14.09 17.96 16.44 19.1L17.64 17.3C17.89 16.92 18.35 16.72 18.8 16.8L22.53 17.49C23.09 17.59 23.5 18.08 23.5 18.65V21.75C23.5 23.08 22.36 24.13 21.04 24C13.52 23.25 7.05 16.78 6.3 9.26C6.17 7.94 7.22 6.8 8.55 6.8Z"
				stroke="#FFFFFF"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
			<path
				class="fc-arc-1"
				d="M17.2 8.2C19.95 8.55 22.15 10.75 22.5 13.5"
				stroke="#FFFFFF"
				stroke-width="1.8"
				stroke-linecap="round"
			/>
			<path
				class="fc-arc-2"
				d="M17.5 4.8C22.05 5.25 25.65 8.85 26.1 13.4"
				stroke="#FFFFFF"
				stroke-width="1.8"
				stroke-linecap="round"
			/>
		</g>

		<!-- Willwarm geometric WW mark centered inside 32x32 -->
		<g class="fc-ww">
			<g transform="translate(3.5, 9.2) scale(0.223)" fill="#FFFFFF">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M23 0L38.36 27.93L43.71 18.2L33.7 0H57L72.17 27.59L80.42 12.6H87.62L72 41L52.75 6H43.84L50.77 18.6L38.45 41L19.2 6H10.4L36.8 54H41.15L56 27L70.85 54H75.2L101.6 6H73.9L69.5 14L65.65 7L69.5 0H112L79 60H67L56 40L45 60H33L0 0H23Z"
				/>
			</g>
		</g>
	</svg>
</a>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.floating-call {
		display: none;
		position: fixed;
		right: 1.25rem;
		bottom: calc(1.25rem + env(safe-area-inset-bottom, 0px));
		z-index: 45;
		width: 56px;
		height: 56px;
		align-items: center;
		justify-content: center;
		background-color: $accent-ember;
		color: #ffffff;
		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 16px;
		box-shadow:
			0 12px 28px rgba(0, 0, 0, 0.55),
			0 0 0 1px rgba(234, 88, 12, 0.35);
		transition:
			background-color $duration-fast $ease-out,
			transform $duration-fast $ease-out;

		&:hover {
			background-color: $accent-ember-hover;
			transform: translateY(-2px);
		}

		&:active {
			transform: translateY(0);
		}

		@include tablet {
			display: inline-flex;
		}

		@include reduced-motion {
			transition: background-color $duration-fast $ease-out;
			&:hover {
				transform: none;
			}
		}
	}
</style>
