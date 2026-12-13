<script module lang="ts">
	export interface ResponsiveVideoSource {
		src: string;
		media?: string;
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		src?: string | null;
		mobileSrc?: string | null;
		sources?: ResponsiveVideoSource[];
		mobileBreakpoint?: number;
		poster?: string;
		alt: string;
		aspectRatio?: string;
		fit?: 'cover' | 'contain';
		objectPosition?: string;
		active?: boolean;
		deactivateDelayMs?: number;
		autoplay?: boolean;
		loop?: boolean;
		muted?: boolean;
		preload?: 'none' | 'metadata' | 'auto';
		playThreshold?: number;
		restartKey?: string | number;
		class?: string;
	}

	let {
		src = null,
		mobileSrc = null,
		sources = undefined,
		mobileBreakpoint = 768,
		poster = undefined,
		alt,
		aspectRatio = '16 / 9',
		fit = 'cover',
		objectPosition = 'center',
		active = true,
		deactivateDelayMs = 280,
		autoplay = true,
		loop = true,
		muted = true,
		preload = 'metadata',
		playThreshold = 0.15,
		restartKey = undefined,
		class: className = ''
	}: Props = $props();

	let containerEl: HTMLDivElement | undefined = $state();
	let videoEl: HTMLVideoElement | undefined = $state();

	let isMobileViewport = $state(false);
	let matchedSourcesSrc = $state<string | null>(null);
	let reducedMotion = $state(false);
	let isInView = $state(false);
	let isDocumentVisible = $state(true);

	const activeSrc = $derived.by(() => {
		if (sources && sources.length > 0) {
			return matchedSourcesSrc;
		}
		if (isMobileViewport && mobileSrc) {
			return mobileSrc;
		}
		return src ?? mobileSrc ?? null;
	});

	const shouldPlay = $derived(
		Boolean(activeSrc) && active && autoplay && !reducedMotion && isInView && isDocumentVisible
	);

	// Track responsive media queries for `sources` or `mobileBreakpoint`
	$effect(() => {
		if (typeof window === 'undefined') return;

		if (sources && sources.length > 0) {
			const entries = sources.map((item) => ({
				src: item.src,
				mq: item.media ? window.matchMedia(item.media) : null
			}));

			const resolveSources = () => {
				const found = entries.find((entry) => !entry.mq || entry.mq.matches);
				matchedSourcesSrc = found ? found.src : null;
			};

			resolveSources();

			for (const entry of entries) {
				entry.mq?.addEventListener('change', resolveSources);
			}

			return () => {
				for (const entry of entries) {
					entry.mq?.removeEventListener('change', resolveSources);
				}
			};
		}

		matchedSourcesSrc = null;
		const mqMobile = window.matchMedia(`(max-width: ${mobileBreakpoint}px)`);
		isMobileViewport = mqMobile.matches;

		const onMobileChange = (e: MediaQueryListEvent) => {
			isMobileViewport = e.matches;
		};

		mqMobile.addEventListener('change', onMobileChange);
		return () => {
			mqMobile.removeEventListener('change', onMobileChange);
		};
	});

	// Observe persistent container visibility, reduced motion, and page visibility
	onMount(() => {
		const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mqReduced.matches;
		isDocumentVisible = !document.hidden;

		const onReducedChange = (e: MediaQueryListEvent) => {
			reducedMotion = e.matches;
		};

		const onVisibilityChange = () => {
			isDocumentVisible = !document.hidden;
		};

		mqReduced.addEventListener('change', onReducedChange);
		document.addEventListener('visibilitychange', onVisibilityChange);

		let observer: IntersectionObserver | undefined;
		if (containerEl) {
			observer = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						isInView = entry.isIntersecting;
					}
				},
				{ threshold: playThreshold }
			);
			observer.observe(containerEl);
		}

		return () => {
			mqReduced.removeEventListener('change', onReducedChange);
			document.removeEventListener('visibilitychange', onVisibilityChange);
			observer?.disconnect();
		};
	});

	let lastSource: string | null = null;
	let lastRestartKey: string | number | undefined = undefined;
	let lastActive: boolean | undefined = undefined;
	let hasInitializedSource = false;
	let deactivateTimer: number | undefined;

	function clearDeactivateTimer() {
		if (deactivateTimer !== undefined) {
			window.clearTimeout(deactivateTimer);
			deactivateTimer = undefined;
		}
	}

	onMount(() => {
		return () => {
			clearDeactivateTimer();
		};
	});

	// Manage seamless activation, hidden reset after fade-out, and play/pause state
	$effect(() => {
		const el = videoEl;
		const currentSrc = activeSrc;
		const currentKey = restartKey;
		const isActive = active;
		const playActive = shouldPlay;
		const isMuted = muted;
		const isReduced = reducedMotion;
		const delayMs = deactivateDelayMs;

		if (!el || !currentSrc) {
			clearDeactivateTimer();
			lastSource = currentSrc;
			lastRestartKey = currentKey;
			lastActive = isActive;
			hasInitializedSource = false;
			return;
		}

		el.muted = isMuted;

		const sourceChanged = !hasInitializedSource || currentSrc !== lastSource;
		const keyChanged = hasInitializedSource && currentKey !== lastRestartKey;
		const becameActive = hasInitializedSource && isActive && lastActive === false;
		const becameInactive = hasInitializedSource && !isActive && lastActive === true;

		lastSource = currentSrc;
		lastRestartKey = currentKey;
		lastActive = isActive;
		hasInitializedSource = true;

		let cleanupListener: (() => void) | undefined;

		if (isActive) {
			clearDeactivateTimer();
		}

		const resetToStart = () => {
			try {
				if (Math.abs(el.currentTime) > 0.04) {
					el.currentTime = 0;
				}
			} catch {
				// Ignore if metadata is not ready yet
			}
		};

		if (sourceChanged || keyChanged) {
			resetToStart();
			if (sourceChanged) {
				el.load();
			}
		} else if (becameActive) {
			resetToStart();
		}

		const attemptPlay = () => {
			if (!playActive) return;
			el.play().catch(() => {
				// Autoplay may be blocked by battery-saver policies; poster stays visible.
			});
		};

		if (playActive) {
			if ((sourceChanged || keyChanged) && el.readyState < 2) {
				const onReady = () => {
					resetToStart();
					attemptPlay();
				};
				el.addEventListener('canplay', onReady, { once: true });
				cleanupListener = () => {
					el.removeEventListener('canplay', onReady);
				};
			} else {
				attemptPlay();
			}
		} else if (becameInactive) {
			// Let the container crossfade out smoothly before pausing and seeking back to frame 0
			clearDeactivateTimer();
			const settleDelay = isReduced ? 0 : Math.max(0, delayMs);
			if (settleDelay === 0) {
				el.pause();
				resetToStart();
			} else {
				deactivateTimer = window.setTimeout(() => {
					deactivateTimer = undefined;
					el.pause();
					resetToStart();
				}, settleDelay);
			}
		} else {
			el.pause();
		}

		return () => {
			cleanupListener?.();
		};
	});
</script>

<div
	bind:this={containerEl}
	class={`video-showcase ${className}`.trim()}
	style:--video-aspect-ratio={aspectRatio}
	style:--video-fit={fit}
	style:--video-position={objectPosition}
>
	{#if activeSrc}
		<video
			bind:this={videoEl}
			src={activeSrc}
			{poster}
			autoplay={autoplay && active && !reducedMotion}
			{muted}
			{loop}
			playsinline
			{preload}
			aria-label={alt}
		></video>
	{:else if poster}
		<img src={poster} {alt} />
	{/if}
</div>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.video-showcase {
		position: relative;
		width: 100%;
		aspect-ratio: var(--video-aspect-ratio, 16 / 9);
		background-color: $bg-media-frame;
		overflow: hidden;

		video,
		img {
			display: block;
			width: 100%;
			height: 100%;
			object-fit: var(--video-fit, cover);
			object-position: var(--video-position, center);
		}

		img {
			transition: transform 600ms $ease-out;
		}

		&:hover img {
			transform: scale(1.02);
		}

		@include reduced-motion {
			&:hover img {
				transform: none;
			}
		}
	}
</style>
