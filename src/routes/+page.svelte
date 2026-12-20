<script lang="ts">
	import { heroEntrance } from '$lib/actions/heroEntrance';
	import { reveal } from '$lib/actions/reveal';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import PartnerBrands from '$lib/components/PartnerBrands.svelte';
	import ProductReelStage from '$lib/components/ProductReelStage.svelte';
	import { SITE_CONFIG } from '$lib/config/site';

	const siteOrigin = 'https://willwarm.ru';
	const pageTitle = 'Willwarm — трубчатые радиаторы, конвекторы и Haier в СПб';
	const pageDescription =
		'Трубчатые радиаторы Zehnder, Arbonia, КЗТО, Rifar в цвет RAL, внутрипольные конвекторы и тепловые насосы Haier в СПб. Подбор и аналоги.';
	const structuredData = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${siteOrigin}/#website`,
				url: `${siteOrigin}/`,
				name: 'Willwarm',
				inLanguage: 'ru-RU',
				publisher: { '@id': `${siteOrigin}/#organization` }
			},
			{
				'@type': ['Organization', 'HomeAndConstructionBusiness'],
				'@id': `${siteOrigin}/#organization`,
				name: 'Willwarm',
				legalName: 'ИП Савченко Анатолий Андреевич',
				url: `${siteOrigin}/`,
				logo: `${siteOrigin}/brand/willwarm-logo-horizontal.svg`,
				image: `${siteOrigin}/images/hero-climate-stage.jpg`,
				description:
					'Поставка стальных трубчатых и дизайнерских радиаторов (Zehnder, Arbonia, КЗТО, Rifar, окраска по RAL и подбор аналогов), внутрипольных конвекторов и климатических систем и тепловых насосов Haier в Санкт-Петербурге и по всей России.',
				email: SITE_CONFIG.email,
				sameAs: [SITE_CONFIG.telegramHref],
				address: {
					'@type': 'PostalAddress',
					addressCountry: 'RU',
					addressRegion: 'Санкт-Петербург',
					addressLocality: 'Санкт-Петербург',
					streetAddress: 'ТЦ «Василеостровский», ул. Уральская, д. 10, к. 2, лит. А, секция 87Б'
				},
				areaServed: ['Санкт-Петербург', 'Ленинградская область', 'Россия'],
				openingHoursSpecification: [
					{
						'@type': 'OpeningHoursSpecification',
						dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
						opens: '09:00',
						closes: '19:00'
					},
					{
						'@type': 'OpeningHoursSpecification',
						dayOfWeek: 'Saturday',
						opens: '10:00',
						closes: '17:00'
					}
				],
				brand: [
					{ '@type': 'Brand', name: 'Haier' },
					{ '@type': 'Brand', name: 'КЗТО' },
					{ '@type': 'Brand', name: 'Zehnder' },
					{ '@type': 'Brand', name: 'Arbonia' },
					{ '@type': 'Brand', name: 'Rifar' }
				],
				hasOfferCatalog: {
					'@type': 'OfferCatalog',
					name: 'Отопительное и климатическое оборудование Willwarm',
					itemListElement: [
						{
							'@type': 'OfferCatalog',
							name: 'Трубчатые и дизайнерские радиаторы (Zehnder, Arbonia, КЗТО, Rifar, окраска по RAL)'
						},
						{
							'@type': 'OfferCatalog',
							name: 'Внутрипольные и напольные конвекторы под панорамное остекление'
						},
						{
							'@type': 'OfferCatalog',
							name: 'Сплит-системы, мульти-сплит и тепловые насосы Haier'
						}
					]
				}
			}
		]
	};
	const jsonLdScript =
		'<script type="application/ld+json">' +
		JSON.stringify(structuredData).replace(/</g, '\\u003c') +
		'<' +
		'/script>';
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={`${siteOrigin}/`} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:site_name" content="Willwarm" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={`${siteOrigin}/`} />
	<meta property="og:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
	<meta property="og:image:width" content="1344" />
	<meta property="og:image:height" content="756" />
	<meta
		property="og:image:alt"
		content="Willwarm — дизайнерские радиаторы и климатические системы в Санкт-Петербурге"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
	{@html jsonLdScript}
</svelte:head>

<section class="hero" aria-labelledby="home-hero-title" use:heroEntrance>
	<div class="hero__backdrop" aria-hidden="true">
		<img
			class="hero__img hero__img--dark"
			src="/images/hero-climate-stage.jpg"
			alt=""
			fetchpriority="high"
		/>
		<img
			class="hero__img hero__img--light"
			src="/images/hero-climate-stage-light.jpg"
			alt=""
			decoding="async"
		/>
		<div class="hero__scrim"></div>
	</div>

	<div class="container hero__content">
		<h1 id="home-hero-title" class="hero__title">
			Климат и тепло для архитектуры Санкт-Петербурга
		</h1>
		<p class="hero__lead">
			Поставляем кондиционеры и дизайнерские радиаторы от единичных квартир до коммерческих объектов, а для установки подключаем монтажного партнера со скидкой для клиентов Willwarm.
		</p>
		<a class="btn-primary hero__cta" href="#contact">Подобрать оборудование</a>
	</div>
</section>

<PartnerBrands
	id="brands"
	heading="Официальный партнер Haier"
	description="Прямые поставки климатических систем Haier, а также дизайнерских и трубчатых радиаторов КЗТО, Zehnder, Arbonia и Rifar с заводской гарантией."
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
		}

		&__img {
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			object-fit: cover;
			object-position: 68% center;

			&--light {
				opacity: 0;
				visibility: hidden;
			}
		}

		:global(:root[data-theme='light']) &__img--dark {
			opacity: 0;
			visibility: hidden;
		}

		:global(:root[data-theme='light']) &__img--light {
			opacity: 1;
			visibility: visible;
		}

		@media (prefers-color-scheme: light) {
			:global(:root:not([data-theme='dark'])) &__img--dark {
				opacity: 0;
				visibility: hidden;
			}

			:global(:root:not([data-theme='dark'])) &__img--light {
				opacity: 1;
				visibility: visible;
			}
		}

		&__scrim {
			position: absolute;
			inset: 0;
			background: $hero-scrim-desktop;

			@include mobile {
				background: $hero-scrim-mobile;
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
		background-color: $bg-surface;
		border: 1px solid $border-subtle;
		border-radius: $radius-lg;
		overflow: clip;
		transition: border-color $duration-base $ease-out;

		&:hover {
			border-color: $accent-ember-border;

			.segment-portal__media img {
				transform: scale(1.03);
			}

			.segment-portal__action {
				color: $accent-ember;
			}
		}

		@include reduced-motion {
			transition: border-color $duration-base $ease-out;
			&:hover {
				.segment-portal__media img {
					transform: none;
				}
			}
		}

		&__media {
			position: relative;
			aspect-ratio: 16 / 10;
			overflow: clip;
			background-color: $bg-surface;
			border-bottom: 1px solid $border-subtle;

			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				backface-visibility: hidden;
				will-change: transform;
				transition: transform 500ms $ease-out;
			}
		}

		&__scrim {
			position: absolute;
			inset: 0;
			background: $portal-scrim;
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
