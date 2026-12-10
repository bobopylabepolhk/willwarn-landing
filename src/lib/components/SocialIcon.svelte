<script lang="ts">
	interface Props {
		name: 'email' | 'max' | 'telegram' | 'phone';
		size?: number;
		class?: string;
	}

	let { name, size = 18, class: className = '' }: Props = $props();
</script>

{#if name === 'email'}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		class={className}
		aria-hidden="true"
	>
		<rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" stroke-width="1.8" />
		<path
			d="M3.5 6L12 13L20.5 6"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
{:else if name === 'telegram'}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		class={className}
		aria-hidden="true"
	>
		<path
			d="M21.42 4.19L2.96 11.31C1.7 11.82 1.71 12.52 2.73 12.83L7.47 14.31L18.43 7.39C18.95 7.08 19.42 7.25 19.03 7.59L10.15 15.61L9.82 20.52C10.3 20.52 10.51 20.3 10.78 20.04L13.09 17.79L17.9 21.34C18.79 21.83 19.42 21.58 19.65 20.52L22.81 5.62C23.14 4.32 22.31 3.73 21.42 4.19Z"
			fill="currentColor"
		/>
	</svg>
{:else if name === 'max'}
	<svg
		width={size}
		height={size}
		viewBox="0 0 42 42"
		fill="none"
		class={className}
		aria-hidden="true"
	>
		<path
			fill="currentColor"
			fill-rule="evenodd"
			clip-rule="evenodd"
			d="M21.47 41.88c-4.11 0-6.02-.6-9.34-3-2.1 2.7-8.75 4.81-9.04 1.2 0-2.71-.6-5-1.28-7.5C1 29.5.08 26.07.08 21.1.08 9.23 9.82.3 21.36.3c11.55 0 20.6 9.37 20.6 20.91a20.6 20.6 0 0 1-20.49 20.67m.17-31.32c-5.62-.29-10 3.6-10.97 9.7-.8 5.05.62 11.2 1.83 11.52.58.14 2.04-1.04 2.95-1.95a10.4 10.4 0 0 0 5.08 1.81 10.7 10.7 0 0 0 11.19-9.97 10.7 10.7 0 0 0-10.08-11.1Z"
		/>
	</svg>
{:else}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		class={className}
		aria-hidden="true"
	>
		<path
			d="M5.62 3.25H8.9C9.42 3.25 9.87 3.62 9.96 4.13L10.67 8.05C10.75 8.48 10.56 8.92 10.2 9.16L8.4 10.36C9.54 12.71 11.29 14.46 13.64 15.6L14.84 13.8C15.08 13.44 15.52 13.25 15.95 13.33L19.87 14.04C20.38 14.13 20.75 14.58 20.75 15.1V18.38C20.75 19.69 19.63 20.72 18.33 20.59C10.76 19.84 4.16 13.24 3.41 5.67C3.28 4.37 4.31 3.25 5.62 3.25Z"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
{/if}
