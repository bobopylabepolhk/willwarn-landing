<script lang="ts">
	import ContactForm from '$lib/components/ContactForm.svelte';
	import { BRAND_PARTNERS } from '$lib/config/site';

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
</script>

<svelte:head>
	<title>Willwarm B2B | Комплектация объектов для дизайнеров и подрядчиков</title>
	<meta
		name="description"
		content="B2B-поставки кондиционеров Haier и дизайнерских радиаторов КЗТО, Zehnder, Arbonia, Rifar в Санкт-Петербурге. Спецификации, НДС, доставка партнером."
	/>
</svelte:head>

<section class="page-hero" aria-labelledby="b2b-hero-title">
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
		<h2 id="b2b-benefits-heading">Почему проектные команды работают с Willwarm</h2>

		<div class="benefits-grid">
			{#each b2bBenefits as item (item.title)}
				<div class="benefits-grid__item">
					<h3>{item.title}</h3>
					<p>{item.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="b2b-sequence" aria-labelledby="b2b-sequence-heading">
	<div class="container">
		<div class="b2b-sequence__header">
			<h2 id="b2b-sequence-heading">Порядок комплектации и отгрузки</h2>
			<p>Без лишней бюрократии и навязанных монтажных бригад: вы получаете проверенное оборудование точно в срок.</p>
		</div>

		<ol class="sequence-list">
			{#each workflowSteps as item (item.step)}
				<li class="sequence-list__item">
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

<section class="b2b-brands" aria-labelledby="b2b-brands-heading">
	<div class="container">
		<div class="b2b-brands__header">
			<h2 id="b2b-brands-heading">Бренды для коммерческих и частных проектов</h2>
			<p>
				Официальное партнерство с Haier и КЗТО дополняем европейской и российской классикой для любых технических условий.
			</p>
		</div>

		<div class="b2b-brands__rows">
			{#each BRAND_PARTNERS as brand (brand.name)}
				<div class="b2b-brands__row">
					<div class="b2b-brands__name-col">
						<img
							src={brand.logo}
							alt={brand.name}
							class="b2b-brands__logo b2b-brands__logo--{brand.logoVariant}"
						/>
						<span class="b2b-brands__origin">{brand.origin}</span>
					</div>
					<p>{brand.summary}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<ContactForm
	id="b2b-contact"
	segment="b2b"
	heading="Запросить B2B расчет по объекту"
	subheading="Опишите проект или укажите, куда вам удобнее прислать спецификацию и прайс-лист: в Telegram, MAX, по телефону или на Email."
	requestPlaceholder="Например: комплектация апартаментов на Петроградке, нужны 8 трубчатых радиаторов Arbonia/КЗТО и мульти-сплит Haier"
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
			background:
				linear-gradient(90deg, rgba(10, 10, 10, 0.94) 0%, rgba(10, 10, 10, 0.72) 52%, rgba(10, 10, 10, 0.22) 100%),
				linear-gradient(180deg, rgba(10, 10, 10, 0.56) 0%, rgba(10, 10, 10, 0.12) 40%, rgba(10, 10, 10, 0.9) 100%);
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
		background-color: $bg-monolith;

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
			color: $accent-ember-hover;
		}

		&__body {
			display: flex;
			flex-direction: column;
			gap: 0.5rem;
		}
	}

	.b2b-brands {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		&__header {
			display: flex;
			flex-direction: column;
			gap: 0.875rem;
			margin-bottom: 2.75rem;
		}

		&__rows {
			border-top: 1px solid $border-subtle;
		}

		&__row {
			display: grid;
			grid-template-columns: 1fr 1.6fr;
			gap: 2rem;
			padding-block: 1.5rem;
			border-bottom: 1px solid $border-subtle;
			align-items: start;

			@include tablet {
				grid-template-columns: 1fr;
				gap: 0.625rem;
			}
		}

		&__name-col {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.625rem;
		}

		&__logo {
			display: block;
			width: auto;
			object-fit: contain;
			object-position: left center;

			&--wide {
				height: 26px;
			}

			&--tall {
				height: 32px;
			}

			&--badge {
				height: 30px;
			}
		}

		&__origin {
			font-size: $text-sm;
			color: $text-muted;
		}
	}
</style>
