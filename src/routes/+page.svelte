<script lang="ts">
	import { heroEntrance } from '$lib/actions/heroEntrance';
	import { reveal } from '$lib/actions/reveal';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import PartnerBrands from '$lib/components/PartnerBrands.svelte';
	import ProductReelStage from '$lib/components/ProductReelStage.svelte';
	import { SITE_CONFIG } from '$lib/config/site';
</script>

<svelte:head>
	<title>Willwarm | Климатическое и отопительное оборудование в Санкт-Петербурге</title>
	<meta
		name="description"
		content="Официальный партнер Haier и КЗТО в Санкт-Петербурге. Поставки кондиционеров и дизайнерских радиаторов Zehnder, Arbonia, Rifar для бизнеса и частных клиентов."
	/>
</svelte:head>

<section class="hero" aria-labelledby="home-hero-title" use:heroEntrance>
	<div class="hero__backdrop" aria-hidden="true">
		<img src="/images/hero-climate-stage.jpg" alt="" fetchpriority="high" />
		<div class="hero__scrim"></div>
	</div>

	<div class="container hero__content">
		<h1 id="home-hero-title" class="hero__title">
			Климат и тепло для архитектуры Санкт-Петербурга
		</h1>
		<p class="hero__lead">
			Поставляем кондиционеры и дизайнерские радиаторы без монтажа: от единичных квартир до коммерческих объектов.
		</p>
		<a class="btn-primary hero__cta" href="#contact">Подобрать оборудование</a>
	</div>
</section>

<PartnerBrands
	id="brands"
	heading="Официальный партнер Haier и КЗТО"
	description="Работаем напрямую с ведущими производителями климата и стальных трубчатых радиаторов, сохраняя заводские гарантии и точные сроки отгрузки."
/>

<ProductReelStage />

<section class="segments-section" aria-labelledby="segments-heading">
	<div class="container">
		<div class="segments-section__header" use:reveal>
			<h2 id="segments-heading">Два формата работы под вашу задачу</h2>
			<p>
				Отдельные условия комплектации для проектных бюро, застройщиков и частных владельцев жилья.
			</p>
		</div>

		<div class="segments-grid">
			<a class="segment-portal" href="/b2b" use:reveal>
				<div class="segment-portal__media">
					<img
						src="/images/b2b-architectural-space.svg"
						alt="Коммерческий лофт-интерьер с черными вертикальными радиаторами"
					/>
					<div class="segment-portal__scrim" aria-hidden="true"></div>
				</div>
				<div class="segment-portal__body">
					<h3>Для бизнеса и дизайнеров</h3>
					<p>
						Оптовые цены, работа с НДС по безналичному расчету, подбор по спецификации и отгрузка на объект через транспортного партнера.
					</p>
					<span class="segment-portal__action">Перейти в раздел →</span>
				</div>
			</a>

			<a class="segment-portal" href="/b2c" use:reveal={{ delay: 90 }}>
				<div class="segment-portal__media">
					<img
						src="/images/b2c-residential-comfort.jpg"
						alt="Современная квартира в темных тонах с дизайнерским радиатором и кондиционером"
					/>
					<div class="segment-portal__scrim" aria-hidden="true"></div>
				</div>
				<div class="segment-portal__body">
					<h3>Для квартиры и дома</h3>
					<p>
						Честный расчет мощности и рабочего давления, официальная гарантия производителя и бережная доставка до подъезда или терминала.
					</p>
					<span class="segment-portal__action">Перейти в раздел →</span>
				</div>
			</a>
		</div>
	</div>
</section>

<section class="logistics-section" aria-labelledby="logistics-heading">
	<div class="container">
		<div class="logistics-section__grid" use:reveal>
			<h2 id="logistics-heading">{SITE_CONFIG.shippingPartner.title}</h2>
			<div class="logistics-section__copy">
				<p>{SITE_CONFIG.shippingPartner.description}</p>
				<dl class="logistics-facts">
					<div class="logistics-facts__item">
						<dt>География отгрузок</dt>
						<dd>Санкт-Петербург, Ленинградская область и отправка по всей России</dd>
					</div>
					<div class="logistics-facts__item">
						<dt>Контроль упаковки</dt>
						<dd>Проверка серийных номеров, крепежа и защитной обрешетки перед отправкой</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>

<ContactForm
	id="contact"
	segment="general"
	heading="Запросить подбор или расчет поставки"
	subheading="Оставьте имя, краткое описание задачи и выберите удобный способ связи: телефон, MAX, Telegram или Email."
/>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.hero {
		position: relative;
		min-height: 100dvh;
		display: flex;
		align-items: flex-end;
		padding-top: 7rem;
		padding-bottom: clamp(3.5rem, 8vh, 6rem);
		overflow: hidden;

		&__backdrop {
			position: absolute;
			inset: 0;
			z-index: 0;

			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				object-position: 68% center;
			}
		}

		&__scrim {
			position: absolute;
			inset: 0;
			background:
				linear-gradient(90deg, rgba(10, 10, 10, 0.96) 0%, rgba(10, 10, 10, 0.8) 52%, rgba(10, 10, 10, 0.44) 100%),
				linear-gradient(180deg, rgba(10, 10, 10, 0.7) 0%, rgba(10, 10, 10, 0.34) 44%, rgba(10, 10, 10, 0.95) 100%);

			@include mobile {
				background:
					linear-gradient(90deg, rgba(10, 10, 10, 0.92) 0%, rgba(10, 10, 10, 0.72) 100%),
					linear-gradient(180deg, rgba(10, 10, 10, 0.72) 0%, rgba(10, 10, 10, 0.56) 44%, rgba(10, 10, 10, 0.96) 100%);
			}
		}

		&__content {
			position: relative;
			z-index: 1;
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 1.375rem;
		}

		&__title {
			font-size: clamp(2.5rem, 6vw, 5.25rem);
			line-height: 0.98;
			letter-spacing: -0.035em;
			max-width: 14ch;
			color: $text-primary;
		}

		&__lead {
			font-size: $text-body;
			color: $text-secondary;
			max-width: 46ch;
		}

		&__cta {
			margin-top: 0.5rem;
		}
	}

	.segments-section {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		&__header {
			display: flex;
			flex-direction: column;
			gap: 0.875rem;
			margin-bottom: 2.75rem;
		}
	}

	.segments-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;

		@include tablet {
			grid-template-columns: 1fr;
		}
	}

	.segment-portal {
		display: flex;
		flex-direction: column;
		background-color: $bg-monolith;
		border: 1px solid $border-subtle;
		border-radius: $radius-lg;
		overflow: hidden;
		transition:
			border-color $duration-base $ease-out,
			transform $duration-base $ease-out;

		&:hover {
			border-color: $accent-ember-border;
			transform: translateY(-2px);

			.segment-portal__media img {
				transform: scale(1.03);
			}

			.segment-portal__action {
				color: $accent-ember-hover;
			}
		}

		@include reduced-motion {
			transition: border-color $duration-base $ease-out;
			&:hover {
				transform: none;
				.segment-portal__media img {
					transform: none;
				}
			}
		}

		&__media {
			position: relative;
			aspect-ratio: 16 / 10;
			overflow: hidden;
			background-color: $bg-obsidian;

			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				transition: transform 500ms $ease-out;
			}
		}

		&__scrim {
			position: absolute;
			inset: 0;
			background: linear-gradient(180deg, rgba(10, 10, 10, 0) 45%, rgba(18, 18, 18, 0.95) 100%);
		}

		&__body {
			display: flex;
			flex-direction: column;
			gap: 0.875rem;
			padding: clamp(1.5rem, 3vw, 2.25rem);
			flex: 1;

			h3 {
				font-size: $text-heading;
				line-height: 1.15;
				letter-spacing: -0.02em;
			}

			p {
				flex: 1;
			}
		}

		&__action {
			margin-top: 0.5rem;
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			color: $text-primary;
			transition: color $duration-fast $ease-out;
		}
	}

	.logistics-section {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		&__grid {
			display: grid;
			grid-template-columns: 1fr 1.2fr;
			gap: clamp(2rem, 5vw, 4.5rem);
			align-items: start;

			@include tablet {
				grid-template-columns: 1fr;
			}
		}

		&__copy {
			display: flex;
			flex-direction: column;
			gap: 2rem;
		}
	}

	.logistics-facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid $border-subtle;

		@include mobile {
			grid-template-columns: 1fr;
		}

		&__item {
			display: flex;
			flex-direction: column;
			gap: 0.375rem;

			dt {
				font-family: $font-display;
				font-size: $text-sm;
				font-weight: 600;
				color: $text-primary;
			}

			dd {
				font-size: $text-sm;
				color: $text-secondary;
			}
		}
	}
</style>
