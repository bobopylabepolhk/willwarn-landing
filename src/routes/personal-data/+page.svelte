<script lang="ts">
	import { SITE_CONFIG } from '$lib/config/site';

	const sections = [
		{ id: 'general', title: '1. Общие положения' },
		{ id: 'purposes', title: '2. Цели и состав данных' },
		{ id: 'legal-basis', title: '3. Правовые основания' },
		{ id: 'localization', title: '4. Хранение в РФ и трансграничная передача' },
		{ id: 'third-parties', title: '5. Передача третьим лицам' },
		{ id: 'storage-analytics', title: '6. Локальное хранилище и аналитика' },
		{ id: 'retention', title: '7. Сроки хранения и отзыв согласия' },
		{ id: 'consent-text', title: '8. Согласие на обработку ПДн' },
		{ id: 'operator', title: '9. Реквизиты оператора' }
	];
	const siteOrigin = 'https://willwarm.ru';
	const pageTitle = 'Willwarm — Политика обработки персональных данных';
	const pageDescription =
		'Политика обработки персональных данных и согласие по 152-ФЗ для сайта willwarm.ru (ИП Савченко Анатолий Андреевич).';
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={`${siteOrigin}/personal-data`} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:site_name" content="Willwarm" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={`${siteOrigin}/personal-data`} />
	<meta property="og:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
	<meta property="og:image:width" content="1344" />
	<meta property="og:image:height" content="756" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={`${siteOrigin}/images/hero-climate-stage.jpg`} />
</svelte:head>

<article class="legal-page">
	<div class="container">
		<header class="legal-page__header">
			<a class="legal-page__back" href="/">← Вернуться на главную</a>
			<h1>Политика обработки персональных данных и согласие по 152-ФЗ</h1>
			<p class="legal-page__lead">
				Настоящий документ определяет порядок обработки и защиты персональных данных пользователей сайта
				<a href="https://willwarm.ru">willwarm.ru</a> в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».
			</p>
		</header>

		<div class="legal-page__layout">
			<aside class="legal-toc" aria-label="Оглавление документа">
				<nav class="legal-toc__nav">
					<h2 class="legal-toc__title">Содержание</h2>
					<ul class="legal-toc__list">
						{#each sections as item (item.id)}
							<li>
								<a class="legal-toc__link" href={`#${item.id}`}>{item.title}</a>
							</li>
						{/each}
					</ul>
				</nav>
			</aside>

			<div class="legal-prose">
				<section id="general" class="legal-section">
					<h2>1. Общие положения</h2>
					<p>
						Оператором персональных данных является Индивидуальный предприниматель Савченко Анатолий Андреевич (далее Оператор), ИНН 781606993302, ОГРНИП 320784700140148.
					</p>
					<p>
						Политика действует в отношении всей информации, которую Оператор может получить о посетителе при использовании сайта willwarm.ru и заполнении форм обратной связи для подбора и поставки климатического и отопительного оборудования.
					</p>
				</section>

				<section id="purposes" class="legal-section">
					<h2>2. Цели и состав обрабатываемых данных</h2>
					<p>
						Оператор обрабатывает персональные данные исключительно для консультации по оборудованию, технического расчета теплоотдачи и мощности, подготовки коммерческого предложения или счета, организации доставки заказа, а также подключения монтажного партнера по запросу клиента.
					</p>
					<ul class="legal-list">
						<li>Имя пользователя, указанное в форме заявки;</li>
						<li>Контактные данные выбранного канала связи: номер телефона, адрес электронной почты, имя пользователя или номер в мессенджерах Telegram и MAX;</li>
						<li>Содержание запроса и параметры помещения или объекта, добровольно переданные пользователем;</li>
						<li>Технические обезличенные данные браузера и веб-аналитики, необходимые для корректной работы сайта.</li>
					</ul>
					<p>
						Специальные категории персональных данных и биометрические данные Оператором не запрашиваются и не обрабатываются.
					</p>
				</section>

				<section id="legal-basis" class="legal-section">
					<h2>3. Правовые основания обработки</h2>
					<p>
						Обработка персональных данных осуществляется на основании ст. 6 Федерального закона № 152-ФЗ: с согласия субъекта персональных данных, выраженного путем установки отметки в чекбоксе и отправки формы на сайте, а также в связи с подготовкой и исполнением договора поставки оборудования по инициативе пользователя.
					</p>
				</section>

				<section id="localization" class="legal-section">
					<h2>4. Хранение данных в РФ, защита и трансграничная передача</h2>
					<p>
						В соответствии с ч. 5 ст. 18 Федерального закона № 152-ФЗ запись, систематизация, накопление, хранение, уточнение и извлечение персональных данных граждан Российской Федерации осуществляются Оператором с использованием баз данных и серверов, находящихся на территории Российской Федерации.
					</p>
					<p>
						Оператор принимает необходимые правовые, организационные и технические меры защиты персональных данных от неправомерного доступа, изменения, раскрытия или уничтожения согласно ст. 19 Федерального закона № 152-ФЗ.
					</p>
					<p>
						Трансграничная передача персональных данных Оператором не осуществляется, за исключением случаев, когда сам пользователь явно выбирает мессенджер Telegram в качестве канала обратной связи и инициирует обмен сообщениями через него.
					</p>
				</section>

				<section id="third-parties" class="legal-section">
					<h2>5. Передача данных третьим лицам</h2>
					<p>
						Персональные данные не продаются, не публикуются и не передаются третьим лицам в рекламных целях.
					</p>
					<p>
						Передача контактных данных допускается исключительно профильному транспортному партнеру для оформления и выполнения адресной доставки, а также монтажному партнеру при заказе установки оборудования по поручению клиента и уполномоченным государственным органам в случаях, прямо предусмотренных законодательством Российской Федерации.
					</p>
				</section>

				<section id="storage-analytics" class="legal-section">
					<h2>6. Локальное хранилище и веб-аналитика</h2>
					<p>
						Сайт использует техническое локальное хранилище браузера (ключ <code>willwarm-theme</code> в <code>localStorage</code>) только для сохранения выбранной пользователем цветовой темы оформления (светлой или темной). Данные значения не содержат персональных данных и не передаются третьим лицам.
					</p>
					<p>
						При подключении счетчика Яндекс.Метрики на сайте могут использоваться файлы cookie и обезличенные технические метрики посещаемости для анализа работы страниц. Пользователь вправе ограничить или отключить сохранение cookie в настройках своего браузера.
					</p>
				</section>

				<section id="retention" class="legal-section">
					<h2>7. Сроки хранения и порядок отзыва согласия</h2>
					<p>
						Персональные данные хранятся и обрабатываются в течение 3 (трех) лет с момента их предоставления либо до момента отзыва согласия субъектом персональных данных, если более длительный срок хранения не установлен требованиями налогового или бухгалтерского законодательства РФ.
					</p>
					<p>
						Пользователь вправе в любой момент запросить уточнение, блокирование, уничтожение своих персональных данных или отозвать согласие на их обработку, направив обращение на электронную почту
						<a href={SITE_CONFIG.supportEmailHref}>{SITE_CONFIG.supportEmail}</a>
						с указанием имени и контакта, оставленных в заявке.
					</p>
					<p>
						В соответствии со ст. 21 Федерального закона № 152-ФЗ Оператор прекращает обработку и уничтожает персональные данные в срок до 10 рабочих дней с даты получения отзыва согласия (за исключением случаев, когда обработка обязательна по закону).
					</p>
				</section>

				<section id="consent-text" class="legal-section legal-consent-box">
					<h2>8. Согласие на обработку персональных данных</h2>
					<p>
						Проставляя отметку в чекбоксе «Согласен на обработку персональных данных» и нажимая кнопку отправки формы на сайте willwarm.ru, я свободно, своей волей и в своем интересе даю согласие ИП Савченко Анатолию Андреевичу (ИНН 781606993302, ОГРНИП 320784700140148) на обработку указанных мной персональных данных (имя, телефон, электронная почта, ник/номер в Telegram или MAX, текст запроса).
					</p>
					<p>
						Согласие предоставляется на совершение действий, предусмотренных п. 3 ст. 3 Федерального закона № 152-ФЗ (сбор, запись, систематизация, накопление, хранение, уточнение, извлечение, использование, передача транспортному партнеру для доставки заказа и монтажному партнеру при обращении за установкой, блокирование, удаление, уничтожение) с использованием средств автоматизации и без них в целях подбора оборудования, расчета стоимости, связи со мной и исполнения заявки.
					</p>
					<p>
						Настоящее согласие действует в течение 3 (трех) лет с даты предоставления и может быть отозвано мной в любое время путем направления уведомления на адрес
						<a href={SITE_CONFIG.supportEmailHref}>{SITE_CONFIG.supportEmail}</a>.
					</p>
				</section>

				<section id="operator" class="legal-section">
					<h2>9. Реквизиты оператора</h2>
					<dl class="legal-details">
						<div class="legal-details__row">
							<dt>Оператор</dt>
							<dd>Индивидуальный предприниматель Савченко Анатолий Андреевич</dd>
						</div>
						<div class="legal-details__row">
							<dt>ИНН</dt>
							<dd>781606993302</dd>
						</div>
						<div class="legal-details__row">
							<dt>ОГРНИП</dt>
							<dd>320784700140148</dd>
						</div>
						<div class="legal-details__row">
							<dt>Домен сайта</dt>
							<dd><a href="https://willwarm.ru">willwarm.ru</a></dd>
						</div>
						<div class="legal-details__row">
							<dt>Почта по вопросам ПДн и отзыва согласия</dt>
							<dd><a href={SITE_CONFIG.supportEmailHref}>{SITE_CONFIG.supportEmail}</a></dd>
						</div>
					</dl>
				</section>
			</div>
		</div>
	</div>
</article>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.legal-page {
		padding-top: clamp(6.5rem, 10vw, 8.5rem);
		padding-bottom: clamp(4.5rem, 8vw, 7rem);

		&__header {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 1.25rem;
			padding-bottom: 2.5rem;
			border-bottom: 1px solid $border-subtle;
		}

		&__back {
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			color: $text-secondary;
			transition: color $duration-fast $ease-out;

			&:hover {
				color: $link-hover;
			}
		}

		h1 {
			font-size: clamp(2rem, 4.2vw, 3.25rem);
			line-height: 1.06;
			letter-spacing: -0.03em;
			max-width: 24ch;
		}

		&__lead {
			color: $text-secondary;
			max-width: 65ch;

			a {
				color: $text-primary;
				text-decoration: underline;
				text-underline-offset: 3px;
				transition: color $duration-fast $ease-out;

				&:hover {
					color: $link-hover;
				}
			}
		}

		&__layout {
			display: grid;
			grid-template-columns: minmax(220px, 280px) minmax(0, 1fr);
			gap: clamp(2.5rem, 5vw, 5rem);
			padding-top: 3rem;
			align-items: start;

			@include tablet {
				grid-template-columns: 1fr;
				gap: 2rem;
				padding-top: 2rem;
			}
		}
	}

	.legal-toc {
		position: sticky;
		top: 6rem;

		@include tablet {
			position: static;
		}

		&__nav {
			padding: 1.25rem;
			background-color: $bg-surface;
			border: 1px solid $border-subtle;
			border-radius: $radius-md;
		}

		&__title {
			font-size: $text-sm;
			font-weight: 600;
			color: $text-primary;
			margin-bottom: 0.875rem;
		}

		&__list {
			display: flex;
			flex-direction: column;
			gap: 0.5rem;

			li {
				font-size: $text-sm;
			}
		}

		&__link {
			display: inline-block;
			font-size: $text-sm;
			line-height: 1.4;
			color: $text-secondary;
			transition: color $duration-fast $ease-out;

			&:hover {
				color: $link-hover;
			}
		}
	}

	.legal-prose {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		min-width: 0;
	}

	.legal-section {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		scroll-margin-top: 6rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid $border-subtle;

		&:last-child {
			padding-bottom: 0;
			border-bottom: none;
		}

		h2 {
			font-size: $text-heading;
			line-height: 1.18;
			letter-spacing: -0.02em;
		}

		p a {
			color: $text-primary;
			text-decoration: underline;
			text-underline-offset: 3px;
			transition: color $duration-fast $ease-out;

			&:hover {
				color: $link-hover;
			}
		}

		code {
			padding: 0.125rem 0.375rem;
			background-color: $bg-surface;
			border: 1px solid $border-subtle;
			border-radius: 4px;
			font-size: $text-sm;
			color: $text-primary;
		}
	}

	.legal-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding-left: 1.25rem;
		list-style: disc;

		li {
			color: $text-secondary;
		}
	}

	.legal-consent-box {
		padding: clamp(1.5rem, 3vw, 2.25rem);
		background-color: $bg-surface;
		border: 1px solid $border-subtle;
		border-radius: $radius-lg;
	}

	.legal-details {
		display: flex;
		flex-direction: column;
		border-top: 1px solid $border-subtle;

		&__row {
			display: grid;
			grid-template-columns: minmax(180px, 260px) minmax(0, 1fr);
			gap: 1rem;
			padding-block: 1rem;
			border-bottom: 1px solid $border-subtle;

			@include mobile {
				grid-template-columns: 1fr;
				gap: 0.25rem;
			}

			dt {
				font-family: $font-display;
				font-size: $text-sm;
				font-weight: 600;
				color: $text-muted;
			}

			dd {
				font-size: $text-body;
				color: $text-primary;

				a {
					text-decoration: underline;
					text-underline-offset: 3px;
					transition: color $duration-fast $ease-out;

					&:hover {
						color: $link-hover;
					}
				}
			}
		}
	}
</style>
