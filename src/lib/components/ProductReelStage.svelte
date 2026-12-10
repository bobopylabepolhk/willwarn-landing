<script lang="ts">
	import { SITE_CONFIG } from '$lib/config/site';

	type ReelKey = 'radiators' | 'ac';

	interface ReelItem {
		id: ReelKey;
		tabLabel: string;
		title: string;
		brands: string;
		description: string;
		poster: string;
		videoUrl: string | null;
		alt: string;
	}

	const reels: ReelItem[] = [
		{
			id: 'radiators',
			tabLabel: 'Дизайнерские радиаторы',
			title: 'Точная геометрия стали и теплоотдача под интерьер',
			brands: 'КЗТО, Zehnder, Arbonia, Rifar',
			description:
				'Вертикальные и горизонтальные трубчатые модели, внутрипольные конвекторы и биметаллические секции под рабочее давление городских сетей Санкт-Петербурга и автономных домов.',
			poster: SITE_CONFIG.productShowcase.radiatorsPoster,
			videoUrl: SITE_CONFIG.productShowcase.radiatorsVideoUrl,
			alt: 'Студийная 3D-визуализация стального трубчатого радиатора в темно-графитовом исполнении'
		},
		{
			id: 'ac',
			tabLabel: 'Кондиционеры Haier',
			title: 'Тихая инверторная система с чистой архитектурой корпуса',
			brands: 'Haier (официальный партнер)',
			description:
				'Сплит-системы и мульти-сплит комплексы для спален, гостиных и коммерческих помещений. Официальная поставка, заводская гарантия и подбор мощности по площади и остеклению.',
			poster: SITE_CONFIG.productShowcase.acPoster,
			videoUrl: SITE_CONFIG.productShowcase.acVideoUrl,
			alt: 'Студийная 3D-визуализация настенного инверторного кондиционера Haier в темном матовом корпусе'
		}
	];

	let activeKey = $state<ReelKey>('radiators');
	const current = $derived(reels.find((item) => item.id === activeKey) ?? reels[0]);
</script>

<section class="reel-stage" aria-labelledby="reel-stage-heading">
	<div class="container">
		<div class="reel-stage__header">
			<div class="reel-stage__heading-wrap">
				<h2 id="reel-stage-heading">Инженерная эстетика в деталях</h2>
				<p class="reel-stage__intro">
					Подбираем отопительные приборы и климатические системы в едином стиле под архитектуру объекта. Переключайте направления, чтобы посмотреть ключевые линейки в поставке.
				</p>
			</div>

			<div class="reel-stage__tabs" role="tablist" aria-label="Направление оборудования">
				{#each reels as item (item.id)}
					<button
						type="button"
						role="tab"
						aria-selected={activeKey === item.id}
						class="reel-stage__tab"
						class:is-active={activeKey === item.id}
						onclick={() => (activeKey = item.id)}
					>
						{item.tabLabel}
					</button>
				{/each}
			</div>
		</div>

		<div class="reel-stage__frame">
			<div class="reel-stage__media">
				{#if current.videoUrl}
					<video
						src={current.videoUrl}
						poster={current.poster}
						autoplay
						muted
						loop
						playsinline
						aria-label={current.alt}
					></video>
				{:else}
					<img src={current.poster} alt={current.alt} />
				{/if}
			</div>

			<div class="reel-stage__caption">
				<div class="reel-stage__caption-main">
					<h3>{current.title}</h3>
					<p>{current.description}</p>
				</div>
				<div class="reel-stage__caption-brands">
					<span class="reel-stage__brands-label">Линейка брендов</span>
					<span class="reel-stage__brands-value">{current.brands}</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.reel-stage {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		&__header {
			display: flex;
			align-items: flex-end;
			justify-content: space-between;
			gap: 2rem;
			margin-bottom: 2.5rem;

			@include tablet {
				flex-direction: column;
				align-items: flex-start;
			}
		}

		&__heading-wrap {
			display: flex;
			flex-direction: column;
			gap: 0.875rem;
		}

		&__intro {
			color: $text-secondary;
			max-width: 54ch;
		}

		&__tabs {
			display: inline-flex;
			background-color: $bg-monolith;
			border: 1px solid $border-subtle;
			border-radius: $radius-md;
			padding: 0.25rem;
			gap: 0.25rem;
			flex-shrink: 0;

			@include mobile {
				width: 100%;
			}
		}

		&__tab {
			padding: 0.6875rem 1.25rem;
			border: 1px solid transparent;
			border-radius: $radius-sm;
			background-color: transparent;
			color: $text-secondary;
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			cursor: pointer;
			transition:
				background-color $duration-fast $ease-out,
				border-color $duration-fast $ease-out,
				color $duration-fast $ease-out;

			@include mobile {
				flex: 1;
				padding: 0.6875rem 0.75rem;
			}

			&:hover:not(.is-active) {
				color: $text-primary;
				background-color: $bg-control;
			}

			&.is-active {
				background-color: $accent-ember-tint;
				border-color: $accent-ember-border;
				color: $text-primary;
			}
		}

		&__frame {
			background-color: $bg-monolith;
			border: 1px solid $border-subtle;
			border-radius: $radius-lg;
			overflow: hidden;
		}

		&__media {
			position: relative;
			aspect-ratio: 16 / 9;
			background-color: $bg-obsidian;
			overflow: hidden;

			img,
			video {
				width: 100%;
				height: 100%;
				object-fit: cover;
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

		&__caption {
			display: grid;
			grid-template-columns: 1.5fr 1fr;
			gap: 2rem;
			padding: clamp(1.5rem, 3vw, 2.5rem);
			border-top: 1px solid $border-subtle;

			@include tablet {
				grid-template-columns: 1fr;
				gap: 1.5rem;
			}
		}

		&__caption-main {
			display: flex;
			flex-direction: column;
			gap: 0.625rem;
		}

		&__caption-brands {
			display: flex;
			flex-direction: column;
			justify-content: center;
			gap: 0.375rem;
			padding-left: 2rem;
			border-left: 1px solid $border-subtle;

			@include tablet {
				padding-left: 0;
				padding-top: 1.25rem;
				border-left: none;
				border-top: 1px solid $border-subtle;
			}
		}

		&__brands-label {
			font-size: $text-sm;
			color: $text-muted;
		}

		&__brands-value {
			font-family: $font-display;
			font-size: $text-body;
			font-weight: 600;
			color: $text-primary;
		}
	}
</style>
