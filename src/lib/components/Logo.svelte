<script lang="ts">
	interface Props {
		variant?: 'horizontal' | 'stacked' | 'mark';
		size?: 'sm' | 'md' | 'lg';
		class?: string;
	}

	let { variant = 'horizontal', size = 'md', class: className = '' }: Props = $props();

	const markPath =
		'M23 0L38.36 27.93L43.71 18.2L33.7 0H57L72.17 27.59L80.42 12.6H87.62L72 41L52.75 6H43.84L50.77 18.6L38.45 41L19.2 6H10.4L36.8 54H41.15L56 27L70.85 54H75.2L101.6 6H73.9L69.5 14L65.65 7L69.5 0H112L79 60H67L56 40L45 60H33L0 0H23Z';
</script>

{#if variant === 'mark'}
	<svg
		class="ww-logo ww-logo--mark ww-logo--{size} {className}"
		viewBox="0 0 112 60"
		fill="none"
		aria-hidden="true"
	>
		<path fill-rule="evenodd" clip-rule="evenodd" d={markPath} fill="currentColor" />
	</svg>
{:else if variant === 'stacked'}
	<svg
		class="ww-logo ww-logo--stacked ww-logo--{size} {className}"
		viewBox="0 0 112 88"
		fill="none"
		role="img"
		aria-label="Willwarm"
	>
		<path fill-rule="evenodd" clip-rule="evenodd" d={markPath} fill="currentColor" />
		<g transform="translate(0, 72)" fill="currentColor">
			<path d="M2 0H4.1L6.6 12.2L8.7 0H10.3L12.4 12.2L14.9 0H17L13.6 16H11.4L9.5 4.8L7.6 16H5.4L2 0Z" />
			<path d="M20.5 0H22.6V16H20.5V0Z" />
			<path d="M26.1 0H28.2V14H34.1V16H26.1V0Z" />
			<path d="M37.1 0H39.2V14H45.1V16H37.1V0Z" />
			<path d="M48.3 0H50.4L52.9 12.2L55 0H56.6L58.7 12.2L61.2 0H63.3L59.9 16H57.7L55.8 4.8L53.9 16H51.7L48.3 0Z" />
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M70.9 0H73.1L77.5 16H75.3L74.2 11.8H69.8L68.7 16H66.5L70.9 0ZM72 3.1L70.3 9.8H73.7L72 3.1Z"
			/>
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M81 0H86.6C89.3 0 90.6 1.5 90.6 4.4C90.6 6.7 89.5 8.1 87.7 8.6L90.8 16H88.5L85.6 8.9H83.1V16H81V0ZM83.1 2V7H86.2C87.8 7 88.5 6.1 88.5 4.5C88.5 2.9 87.8 2 86.2 2H83.1Z"
			/>
			<path d="M94.3 16V0H96.8L102.15 11.8L107.5 0H110V16H107.9V4.3L103 15H101.3L96.4 4.3V16H94.3Z" />
		</g>
	</svg>
{:else}
	<svg
		class="ww-logo ww-logo--horizontal ww-logo--{size} {className}"
		viewBox="0 0 248 36"
		fill="none"
		role="img"
		aria-label="Willwarm"
	>
		<g transform="scale(0.6)" fill="currentColor">
			<path fill-rule="evenodd" clip-rule="evenodd" d={markPath} />
		</g>
		<g transform="translate(82, 8) scale(1.35)" fill="currentColor">
			<path d="M0 0H2.1L4.6 12.2L6.7 0H8.3L10.4 12.2L12.9 0H15L11.6 16H9.4L7.5 4.8L5.6 16H3.4L0 0Z" />
			<path d="M19.5 0H21.6V16H19.5V0Z" />
			<path d="M26.1 0H28.2V14H34.1V16H26.1V0Z" />
			<path d="M38.1 0H40.2V14H46.1V16H38.1V0Z" />
			<path d="M50.3 0H52.4L54.9 12.2L57 0H58.6L60.7 12.2L63.2 0H65.3L61.9 16H59.7L57.8 4.8L55.9 16H53.7L50.3 0Z" />
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M73.9 0H76.1L80.5 16H78.3L77.2 11.8H72.8L71.7 16H69.5L73.9 0ZM75 3.1L73.3 9.8H76.7L75 3.1Z"
			/>
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M85 0H90.6C93.3 0 94.6 1.5 94.6 4.4C94.6 6.7 93.5 8.1 91.7 8.6L94.8 16H92.5L89.6 8.9H87.1V16H85V0ZM87.1 2V7H90.2C91.8 7 92.5 6.1 92.5 4.5C92.5 2.9 91.8 2 90.2 2H87.1Z"
			/>
			<path d="M99.3 16V0H101.8L107.15 11.8L112.5 0H115V16H112.9V4.3L108 15H106.3L101.4 4.3V16H99.3Z" />
		</g>
	</svg>
{/if}

<style lang="scss">
	.ww-logo {
		display: block;
		color: inherit;
		flex-shrink: 0;

		&--horizontal {
			width: auto;
			&.ww-logo--sm {
				height: 24px;
			}
			&.ww-logo--md {
				height: 30px;
			}
			&.ww-logo--lg {
				height: 38px;
			}
		}

		&--stacked {
			height: auto;
			&.ww-logo--sm {
				width: 72px;
			}
			&.ww-logo--md {
				width: 96px;
			}
			&.ww-logo--lg {
				width: 120px;
			}
		}

		&--mark {
			height: auto;
			&.ww-logo--sm {
				width: 32px;
			}
			&.ww-logo--md {
				width: 48px;
			}
			&.ww-logo--lg {
				width: 72px;
			}
		}
	}
</style>
