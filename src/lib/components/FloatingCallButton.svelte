<script lang="ts">
	import { SITE_CONFIG } from '$lib/config/site';
</script>

<a
	class="floating-call"
	href={SITE_CONFIG.phoneHref}
	aria-label="Позвонить в Willwarm: {SITE_CONFIG.phoneDisplay}"
>
	<!-- Branded Willwarm mobile call badge: WW mark + handset -->
	<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
		<g transform="translate(2, 2.5) scale(0.116)" fill="#FFFFFF" opacity="0.92">
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M23 0L38.36 27.93L43.71 18.2L33.7 0H57L72.17 27.59L80.42 12.6H87.62L72 41L52.75 6H43.84L50.77 18.6L38.45 41L19.2 6H10.4L36.8 54H41.15L56 27L70.85 54H75.2L101.6 6H73.9L69.5 14L65.65 7L69.5 0H112L79 60H67L56 40L45 60H33L0 0H23Z"
			/>
		</g>
		<path
			d="M11.6 12.15H13.9C14.3 12.15 14.64 12.44 14.71 12.83L15.22 15.65C15.28 15.97 15.14 16.3 14.87 16.48L13.52 17.39C14.38 19.19 15.72 20.53 17.52 21.39L18.43 20.04C18.61 19.77 18.94 19.63 19.26 19.69L22.08 20.2C22.47 20.27 22.76 20.61 22.76 21.01V23.31C22.76 24.3 21.92 25.07 20.94 24.97C15.32 24.41 10.5 19.59 9.94 13.97C9.84 12.99 10.61 12.15 11.6 12.15Z"
			fill="#FFFFFF"
		/>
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
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(234, 88, 12, 0.35);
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
