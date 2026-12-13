<script lang="ts">
	import { page } from '$app/state';
	import Logo from '$lib/components/Logo.svelte';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { SITE_CONFIG } from '$lib/config/site';

	let scrollY = $state(0);
	let mobileOpen = $state(false);

	const scrolled = $derived(scrollY > 24);
	const currentPath = $derived(page.url.pathname);

	const contactHref = $derived(
		currentPath === '/b2b'
			? '#b2b-contact'
			: currentPath === '/b2c'
				? '#b2c-contact'
				: currentPath === '/'
					? '#contact'
					: '/#contact'
	);

	function closeMobile() {
		mobileOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && mobileOpen) {
			mobileOpen = false;
		}
	}
</script>

<svelte:window bind:scrollY onkeydown={handleKeydown} />

<header class="site-header" class:site-header--scrolled={scrolled}>
	<div class="container site-header__inner">
		<a class="site-header__brand" href="/" aria-label="Willwarm, на главную" onclick={closeMobile}>
			<Logo variant="horizontal" size="md" />
		</a>

		<nav class="site-header__nav" aria-label="Основная навигация">
			<a class="site-header__link" class:is-active={currentPath === '/'} href="/">Главная</a>
			<a class="site-header__link" class:is-active={currentPath === '/b2b'} href="/b2b">
				Для бизнеса
			</a>
			<a class="site-header__link" class:is-active={currentPath === '/b2c'} href="/b2c">
				Для дома
			</a>
		</nav>

		<div class="site-header__actions">
			<a class="site-header__phone" href={SITE_CONFIG.phoneHref}>
				<SocialIcon name="phone" size={16} />
				<span>{SITE_CONFIG.phoneDisplay}</span>
			</a>

			<ThemeToggle />

			<a class="site-header__cta" href={contactHref}>Связаться</a>

			<button
				type="button"
				class="site-header__burger"
				aria-expanded={mobileOpen}
				aria-controls="mobile-nav-drawer"
				aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				<span class="site-header__burger-line" class:is-open={mobileOpen}></span>
				<span class="site-header__burger-line" class:is-open={mobileOpen}></span>
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Мобильная навигация">
			<div class="container mobile-drawer__inner">
				<a
					class="mobile-drawer__link"
					class:is-active={currentPath === '/'}
					href="/"
					onclick={closeMobile}
				>
					Главная
				</a>
				<a
					class="mobile-drawer__link"
					class:is-active={currentPath === '/b2b'}
					href="/b2b"
					onclick={closeMobile}
				>
					Для бизнеса
				</a>
				<a
					class="mobile-drawer__link"
					class:is-active={currentPath === '/b2c'}
					href="/b2c"
					onclick={closeMobile}
				>
					Для дома
				</a>
				<a class="mobile-drawer__phone" href={SITE_CONFIG.phoneHref} onclick={closeMobile}>
					<SocialIcon name="phone" size={18} />
					<span>{SITE_CONFIG.phoneDisplay}</span>
				</a>
				<a class="btn-primary mobile-drawer__cta" href={contactHref} onclick={closeMobile}>
					Связаться с нами
				</a>
			</div>
		</nav>
	{/if}
</header>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.site-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 40;
		padding-block: 1.125rem;
		background-color: transparent;
		border-bottom: 1px solid transparent;
		transition:
			background-color $duration-base $ease-out,
			border-color $duration-base $ease-out,
			padding $duration-base $ease-out;

		&--scrolled {
			padding-block: 0.875rem;
			background-color: $bg-header-scrolled;
			backdrop-filter: blur(12px);
			border-bottom-color: $border-subtle;
		}

		&__inner {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 1.5rem;
		}

		&__brand {
			display: inline-flex;
			align-items: center;
			color: $text-primary;
			transition: opacity $duration-fast $ease-out;

			&:hover {
				opacity: 0.88;
			}
		}

		&__nav {
			display: flex;
			align-items: center;
			gap: 2rem;

			@include tablet {
				display: none;
			}
		}

		&__link {
			font-size: $text-sm;
			font-weight: 500;
			color: $text-secondary;
			white-space: nowrap;
			transition: color $duration-fast $ease-out;

			&.is-active {
				position: relative;
				color: $text-primary;

				&::after {
					content: '';
					position: absolute;
					left: 0;
					right: 0;
					bottom: -0.375rem;
					height: 1.5px;
					background-color: $accent-ember;
				}
			}

			&:hover {
				color: $link-hover;
			}
		}

		&__actions {
			display: flex;
			align-items: center;
			gap: 1.25rem;
		}

		&__phone {
			display: inline-flex;
			align-items: center;
			gap: 0.5rem;
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			font-variant-numeric: tabular-nums;
			color: $text-primary;
			white-space: nowrap;
			transition: color $duration-fast $ease-out;

			:global(svg) {
				color: $accent-ember-text;
				flex-shrink: 0;
			}

			&:hover {
				color: $accent-ember-text;
			}

			@include tablet {
				display: none;
			}
		}

		&__cta {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			padding: 0.625rem 1.25rem;
			background-color: $accent-ember;
			color: $text-on-accent;
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			border-radius: $radius-sm;
			white-space: nowrap;
			transition:
				background-color $duration-fast $ease-out,
				transform $duration-fast $ease-out;

			&:hover {
				background-color: $accent-ember-hover;
				transform: translateY(-1px);
			}

			@include tablet {
				display: none;
			}
		}

		&__burger {
			display: none;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			gap: 6px;
			width: 42px;
			height: 42px;
			padding: 0;
			background-color: $bg-control;
			border: 1px solid $border-subtle;
			border-radius: $radius-sm;
			cursor: pointer;
			transition: border-color $duration-fast $ease-out;

			&:hover {
				border-color: $border-strong;
			}

			@include tablet {
				display: inline-flex;
			}
		}

		&__burger-line {
			display: block;
			width: 20px;
			height: 2px;
			border-radius: 1px;
			background-color: $text-primary;
			transition:
				transform $duration-fast $ease-out,
				opacity $duration-fast $ease-out;

			&.is-open:first-child {
				transform: translateY(4px) rotate(45deg);
			}

			&.is-open:last-child {
				transform: translateY(-4px) rotate(-45deg);
			}
		}
	}

	.mobile-drawer {
		background-color: $bg-drawer;
		border-top: 1px solid $border-subtle;
		border-bottom: 1px solid $border-subtle;
		margin-top: 0.875rem;

		&__inner {
			display: flex;
			flex-direction: column;
			padding-block: 1.5rem 2rem;
			gap: 0.25rem;
		}

		&__link {
			padding-block: 0.875rem;
			font-family: $font-display;
			font-size: $text-body;
			font-weight: 600;
			color: $text-secondary;
			border-bottom: 1px solid $border-subtle;
			transition: color $duration-fast $ease-out;

			&.is-active {
				color: $text-primary;
			}

			&:hover {
				color: $link-hover;
			}
		}

		&__phone {
			display: inline-flex;
			align-items: center;
			gap: 0.625rem;
			padding-block: 1rem 0.25rem;
			font-family: $font-display;
			font-size: $text-body;
			font-weight: 600;
			color: $text-primary;
			transition: color $duration-fast $ease-out;

			:global(svg) {
				color: $accent-ember-text;
			}

			&:hover {
				color: $link-hover;
			}
		}

		&__cta {
			margin-top: 1rem;
			width: 100%;
		}
	}
</style>
