<script lang="ts">
	import { heroEntrance } from '$lib/actions/heroEntrance';
	import { reveal } from '$lib/actions/reveal';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import PartnerBrands from '$lib/components/PartnerBrands.svelte';

	const b2bBenefits = [
		{
			title: 'Партнерские цены и защита проекта',
			description:
				'Фиксируем скидку для дизайн-студий, архитектурных бюро и монтажных организаций с первого заказа.'
		},
		{
			title: 'Расчет по чертежам и спецификациям',
			description:
				'Принимаем ведомости и планы в PDF, DWG или таблицах: подберем теплоотдачу, межосевое расстояние и мощность климата.'
		},
		{
			title: 'Договор, счет с НДС и ЭДО',
			description:
				'Прозрачная отгрузка на юридическое лицо и ИП по безналичному расчету, полный комплект закрывающих документов.'
		},
		{
			title: 'Доставка партнером прямо на объект',
			description:
				'Координируем поставку со строительной площадкой в Санкт-Петербурге, Ленобласти или отправку транспортной компанией по РФ.'
		}
	];

	const workflowSteps = [
		{
			step: '01',
			title: 'Передача спецификации',
			description:
				'Присылаете план помещения, раздел ОВиК или список позиций по брендам в удобном формате.'
		},
		{
			step: '02',
			title: 'Смета и подбор аналогов',
			description:
				'Рассчитываем точные конфигурации Haier, КЗТО, Zehnder, Arbonia, Rifar и проверяем наличие на складах.'
		},
		{
			step: '03',
			title: 'Резерв и оплата по счету',
			description:
				'Закрепляем партию за объектом, оформляем договор поставки и выставляем счет с НДС.'
		},
		{
			step: '04',
			title: 'Отгрузка транспортным партнером',
			description:
				'Доставляем укомплектованный заказ в согласованное окно разгрузки без задержек на стройке.'
		}
	];
	const siteOrigin = 'https://willwarm.ru';
	const pageTitle = 'Willwarm B2B — радиаторы и кондиционеры для проектов в СПб';
	const pageDescription =
		'B2B-поставки дизайнерских радиаторов Zehnder, Arbonia, КЗТО, Rifar и систем Haier в СПб для архитекторов и дизайнеров: расчет по чертежам, НДС, ЭДО.';
	const breadcrumbJsonLd =
		'<script type="application/ld+json">' +
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Главная', item: `${siteOrigin}/` },
				{ '@type': 'ListItem', position: 2, name: 'Для бизнеса и дизайнеров', item: `${siteOrigin}/b2b` }
			]
		}).replace(/</g, '\\u003c') +
		'<' +
		'/script>';
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={`${siteOrigin}/b2b`} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:site_name" content="Willwarm" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={`${siteOrigin}/b2b`} />
	<meta property="og:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
	<meta property="og:image:width" content="1344" />
	<meta property="og:image:height" content="756" />
	<meta
		property="og:image:alt"
		content="Willwarm B2B — комплектация объектов радиаторами и климатом в Санкт-Петербурге"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
	{@html breadcrumbJsonLd}
</svelte:head>

<section class="page-hero" aria-labelledby="b2b-hero-title" use:heroEntrance>
	<div class="page-hero__backdrop" aria-hidden="true">
		<img src="/images/b2b-architectural-space.svg" alt="" fetchpriority="high" />
		<div class="page-hero__scrim"></div>
	</div>

	<div class="container page-hero__content">
		<h1 id="b2b-hero-title" class="page-hero__title">
			Комплектация объектов климатом и отоплением
		</h1>
		<p class="page-hero__lead">
			Для архитекторов, дизайнеров интерьеров и подрядчиков в Санкт-Петербурге: оптовые условия, НДС и точная логистика.
		</p>
		<a class="btn-primary" href="#b2b-contact">Отправить спецификацию</a>
	</div>
</section>

<section class="b2b-benefits" aria-labelledby="b2b-benefits-heading">
	<div class="container">
		<h2 id="b2b-benefits-heading" use:reveal>Почему проектные команды работают с Willwarm</h2>

		<div class="benefits-grid">
			{#each b2bBenefits as item, i (item.title)}
				<div class="benefits-grid__item" use:reveal={{ delay: (i % 2) * 80 }}>
					<h3>{item.title}</h3>
					<p>{item.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="b2b-sequence" aria-labelledby="b2b-sequence-heading">
	<div class="container">
		<div class="b2b-sequence__header" use:reveal>
			<h2 id="b2b-sequence-heading">Порядок комплектации и отгрузки</h2>
			<p>Без лишней бюрократии: вы получаете проверенное оборудование точно в срок, а при необходимости можете привлечь нашего монтажного партнера на льготных условиях Willwarm.</p>
		</div>

		<ol class="sequence-list">
			{#each workflowSteps as item, i (item.step)}
				<li class="sequence-list__item" use:reveal={{ delay: i * 70 }}>
					<span class="sequence-list__num">{item.step}</span>
					<div class="sequence-list__body">
						<h3>{item.title}</h3>
						<p>{item.description}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<PartnerBrands
	id="b2b-brands"
	heading="Бренды для коммерческих и проектных объектов"
	description="Официальный партнер Haier: прямые поставки климата и дизайнерских радиаторов КЗТО, Zehnder, Arbonia и Rifar для студий дизайна, застройщиков и подрядчиков."
/>

<ContactForm
	id="b2b-contact"
	segment="b2b"
	heading="Запросить B2B расчет по объекту"
	subheading="Опишите проект или укажите, куда вам удобнее прислать спецификацию и прайс-лист: в Telegram, MAX, по телефону или на Email."
	requestPlaceholder={'Укажите тип объекта, количество позиций, нужные бренды и город отгрузки.\nНапример: апартаменты 180 кв. м на Петроградской, 8 радиаторов Arbonia/КЗТО, мульти-сплит Haier, оплата с НДС.'}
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

	.b2b-benefits {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		h2 {
			margin-bottom: 3rem;
		}
	}

	.benefits-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-top: 1px solid $border-subtle;

		@include tablet {
			grid-template-columns: 1fr;
		}

		&__item {
			display: flex;
			flex-direction: column;
			gap: 0.75rem;
			padding: 2rem 2rem 2rem 0;
			border-bottom: 1px solid $border-subtle;

			&:nth-child(even) {
				padding-left: 2rem;
				border-left: 1px solid $border-subtle;

				@include tablet {
					padding-left: 0;
					border-left: none;
				}
			}

			@include tablet {
				padding-right: 0;
			}
		}
	}

	.b2b-sequence {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;
		background-color: $bg-surface;

		&__header {
			display: flex;
			flex-direction: column;
			gap: 0.875rem;
			margin-bottom: 3rem;
		}
	}

	.sequence-list {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.75rem;
		border-top: 1px solid $border-subtle;
		padding-top: 2.25rem;

		@include tablet {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		@include mobile {
			grid-template-columns: 1fr;
		}

		&__item {
			display: flex;
			flex-direction: column;
			gap: 1rem;
		}

		&__num {
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 700;
			color: $accent-ember-text;
		}

		&__body {
			display: flex;
			flex-direction: column;
			gap: 0.5rem;
		}
	}

</style>
