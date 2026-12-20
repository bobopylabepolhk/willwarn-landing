<script lang="ts">
	import { heroEntrance } from '$lib/actions/heroEntrance';
	import { reveal } from '$lib/actions/reveal';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import PartnerBrands from '$lib/components/PartnerBrands.svelte';

	type ScenarioKey = 'apartment' | 'house';

	interface ScenarioInfo {
		id: ScenarioKey;
		label: string;
		title: string;
		recommendation: string;
		brands: string;
		prefill: string;
	}

	const scenarios: ScenarioInfo[] = [
		{
			id: 'apartment',
			label: 'Городская квартира',
			title: 'Надежность для городских сетей и выразительный дизайн в интерьере',
			recommendation:
				'Для старого фонда и новостроек с центральным отоплением подбираем дизайнерские и трубчатые радиаторы с запасом по рабочему давлению, нестандартной высотой и окраской по палитре RAL, а для спален и гостиных тихие инверторные сплит-системы в лаконичном корпусе.',
			brands: 'КЗТО (Гармония), Zehnder Charleston, Arbonia, Rifar (Monolith / Tubog), Haier',
			prefill:
				'Нужен подбор дизайнерских радиаторов и кондиционера для городской квартиры в Санкт-Петербурге (центральное отопление, цвет и высота под интерьер).'
		},
		{
			id: 'house',
			label: 'Загородный дом',
			title: 'Архитектурное отопление и тихий климат для панорамного остекления',
			recommendation:
				'В частных домах с автономным котлом доступны любые европейские и российские дизайнерские линейки: высокие вертикальные и низкие трубчатые радиаторы в цвете стен по RAL, внутрипольные конвекторы под витражи и тихие мульти-сплит системы на несколько комнат.',
			brands: 'Zehnder Charleston, Arbonia, КЗТО, Rifar Tubog, Haier (мульти-сплит)',
			prefill:
				'Подбираю дизайнерские радиаторы (в том числе в цвете RAL), конвекторы и кондиционирование для загородного дома.'
		}
	];

	let activeScenario = $state<ScenarioKey>('apartment');
	let formPrefill = $state('');

	const currentScenario = $derived(
		scenarios.find((s) => s.id === activeScenario) ?? scenarios[0]
	);

	function applyScenarioToForm() {
		formPrefill = currentScenario.prefill;
		const el = document.getElementById('b2c-contact');
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
	const siteOrigin = 'https://willwarm.ru';
	const pageTitle = 'Willwarm — дизайнерские радиаторы и климат для дома в СПб';
	const pageDescription =
		'Подбор дизайнерских радиаторов Zehnder, Arbonia, КЗТО, Rifar в цвете RAL и тихих сплит-систем Haier для квартир и домов в СПб. Гарантия и доставка.';
	const breadcrumbJsonLd =
		'<script type="application/ld+json">' +
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Главная', item: `${siteOrigin}/` },
				{ '@type': 'ListItem', position: 2, name: 'Для квартиры и дома', item: `${siteOrigin}/b2c` }
			]
		}).replace(/</g, '\\u003c') +
		'<' +
		'/script>';
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={`${siteOrigin}/b2c`} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:site_name" content="Willwarm" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={`${siteOrigin}/b2c`} />
	<meta property="og:image" content={`${siteOrigin}/images/b2c-residential-comfort.jpg`} />
	<meta property="og:image:width" content="1344" />
	<meta property="og:image:height" content="756" />
	<meta
		property="og:image:alt"
		content="Willwarm — дизайнерские радиаторы и кондиционеры для квартиры и дома в Санкт-Петербурге"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={`${siteOrigin}/images/b2c-residential-comfort.jpg`} />
	{@html breadcrumbJsonLd}
</svelte:head>

<section class="page-hero" aria-labelledby="b2c-hero-title" use:heroEntrance>
	<div class="page-hero__backdrop" aria-hidden="true">
		<img src="/images/b2c-residential-comfort.jpg" alt="" fetchpriority="high" />
		<div class="page-hero__scrim"></div>
	</div>

	<div class="container page-hero__content">
		<h1 id="b2c-hero-title" class="page-hero__title">
			Тепло и тишина в вашей квартире или доме
		</h1>
		<p class="page-hero__lead">
			Помогаем выбрать точное оборудование под ваши окна, площадь и давление в трубах, с заводской гарантией и доставкой по Санкт-Петербургу.
		</p>
		<a class="btn-primary" href="#b2c-contact">Подобрать под жилье</a>
	</div>
</section>

<section class="scenario-section" aria-labelledby="scenario-heading">
	<div class="container">
		<div class="scenario-section__header" use:reveal>
			<h2 id="scenario-heading">Выберите тип вашего жилья</h2>
			<div class="scenario-tabs" role="tablist" aria-label="Тип жилья">
				{#each scenarios as item (item.id)}
					<button
						type="button"
						role="tab"
						aria-selected={activeScenario === item.id}
						class="scenario-tabs__btn"
						class:is-active={activeScenario === item.id}
						onclick={() => (activeScenario = item.id)}
					>
						{#if item.id === 'apartment'}
							<svg
								class="scenario-tabs__icon"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
								<path d="M16 11h2a2 2 0 0 1 2 2v8" />
								<path d="M2 21h20" />
								<path d="M8 7h1M11 7h1M8 11h1M11 11h1M8 15h1M11 15h1" />
							</svg>
						{:else}
							<svg
								class="scenario-tabs__icon"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M3 10.5L12 3l9 7.5" />
								<path d="M16.5 6.75V4.5h2v3.9" />
								<path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
								<path d="M10 21v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V21" />
							</svg>
						{/if}
						<span>{item.label}</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="scenario-panel" role="tabpanel" use:reveal={{ delay: 80 }}>
			<div class="scenario-panel__main">
				<h3>{currentScenario.title}</h3>
				<p>{currentScenario.recommendation}</p>
				<button type="button" class="btn-primary scenario-panel__cta" onclick={applyScenarioToForm}>
					Запросить расчет для этого варианта
				</button>
			</div>

			<div class="scenario-panel__aside">
				<span class="scenario-panel__label">Рекомендуемые линейки</span>
				<span class="scenario-panel__brands">{currentScenario.brands}</span>
			</div>
		</div>
	</div>
</section>

<section class="b2c-guarantees" aria-labelledby="b2c-guarantees-heading">
	<div class="container">
		<h2 id="b2c-guarantees-heading" use:reveal>Честная поставка и партнерский монтаж со скидкой</h2>

		<div class="guarantees-grid" use:reveal={{ delay: 80 }}>
			<div class="guarantees-grid__item">
				<h3>Подбор по техническим параметрам</h3>
				<p>
					Учитываем этаж, систему отопления (центральная или автономная), сторону света и тип подключения, чтобы прибор служил без протечек и шума.
				</p>
			</div>
			<div class="guarantees-grid__item">
				<h3>Оригинальное оборудование и гарантия</h3>
				<p>
					Поставляем технику напрямую от официальных дистрибьюторов с заполненными гарантийными талонами и паспортами изделий.
				</p>
			</div>
			<div class="guarantees-grid__item">
				<h3>Аккуратная доставка и установка партнером</h3>
				<p>
					Транспортный партнер привозит оборудование в заводской упаковке, а при необходимости наш монтажный партнер выполнит установку со значительной скидкой, недоступной при прямом обращении без Willwarm.
				</p>
			</div>
		</div>
	</div>
</section>

<PartnerBrands
	id="b2c-brands"
	heading="Оригинальные бренды для вашей квартиры и дома"
	description="Официальный партнер Haier в Санкт-Петербурге. Также поставляем оригинальные радиаторы КЗТО, Zehnder, Arbonia и Rifar с заводской гарантией."
/>

<ContactForm
	id="b2c-contact"
	segment="b2c"
	prefillRequest={formPrefill}
	heading="Подобрать оборудование для дома"
	subheading="Напишите площадь комнат или приложите суть задачи. Ответим в Telegram, MAX, по телефону или на Email."
	requestPlaceholder={'Укажите тип жилья (квартира или дом), площадь комнат, тип отопления и нужные бренды.\nНапример: квартира 64 кв. м в Приморском районе, центральное отопление, 3 радиатора КЗТО и сплит-система Haier в спальню.'}
/>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.page-hero {
		position: relative;
		min-height: 82dvh;
		display: flex;
		align-items: flex-end;
		padding-top: 7rem;
		padding-bottom: clamp(3.5rem, 7vh, 5.5rem);
		overflow: hidden;

		&__backdrop {
			position: absolute;
			inset: 0;
			z-index: 0;

			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				object-position: center;
			}
		}

		&__scrim {
			position: absolute;
			inset: 0;
			background: $page-hero-scrim-desktop;

			@include mobile {
				background: $page-hero-scrim-mobile;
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
			font-size: clamp(2.35rem, 5.4vw, 4.75rem);
			line-height: 1;
			letter-spacing: -0.035em;
			max-width: 15ch;
		}

		&__lead {
			max-width: 48ch;
		}
	}

	.scenario-section {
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
	}

	.scenario-tabs {
		display: inline-flex;
		flex-wrap: wrap;
		background-color: $bg-surface;
		border: 1px solid $border-subtle;
		border-radius: $radius-md;
		padding: 0.25rem;
		gap: 0.25rem;

		@include mobile {
			width: 100%;
			flex-direction: column;
		}

		&__btn {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			gap: 0.5rem;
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

			&:hover:not(.is-active) {
				background-color: $bg-control;
				color: $text-primary;
			}

			&.is-active {
				background-color: $accent-ember-tint;
				border-color: $accent-ember-border;
				color: $text-primary;

				.scenario-tabs__icon {
					color: $accent-ember-text;
				}
			}
		}

		&__icon {
			flex-shrink: 0;
			transition: color $duration-fast $ease-out;
		}
	}

	.scenario-panel {
		display: grid;
		grid-template-columns: 1.5fr 1fr;
		gap: 2.5rem;
		padding: clamp(1.75rem, 3.5vw, 3rem);
		background-color: $bg-surface;
		border: 1px solid $border-subtle;
		border-radius: $radius-lg;

		@include tablet {
			grid-template-columns: 1fr;
		}

		&__main {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;

			h3 {
				font-size: $text-heading;
				line-height: 1.15;
				letter-spacing: -0.02em;
			}
		}

		&__cta {
			margin-top: 0.5rem;
		}

		&__aside {
			display: flex;
			flex-direction: column;
			justify-content: center;
			gap: 0.5rem;
			padding-left: 2.25rem;
			border-left: 1px solid $border-subtle;

			@include tablet {
				padding-left: 0;
				padding-top: 1.5rem;
				border-left: none;
				border-top: 1px solid $border-subtle;
			}
		}

		&__label {
			font-size: $text-sm;
			color: $text-muted;
		}

		&__brands {
			font-family: $font-display;
			font-size: $text-body;
			font-weight: 600;
			color: $text-primary;
		}
	}

	.b2c-guarantees {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		h2 {
			margin-bottom: 3rem;
		}
	}

	.guarantees-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
		padding-top: 2rem;
		border-top: 1px solid $border-subtle;

		@include tablet {
			grid-template-columns: 1fr;
		}

		&__item {
			display: flex;
			flex-direction: column;
			gap: 0.625rem;
		}
	}
</style>
