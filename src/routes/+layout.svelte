<script lang="ts">
	import { onMount } from 'svelte';
	import '$styles/global.scss';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import FloatingCallButton from '$lib/components/FloatingCallButton.svelte';
	import { initTheme } from '$lib/stores/theme.svelte';

	let { children } = $props();

	onMount(() => {
		return initTheme();
	});
</script>

<div class="app-shell">
	<Header />
	<main id="main-content">
		{@render children()}
	</main>
	<Footer />
	<FloatingCallButton />
</div>

<style lang="scss">
	.app-shell {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;

		main {
			flex: 1 0 auto;
		}
	}
</style>
