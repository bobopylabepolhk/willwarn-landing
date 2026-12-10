<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	import { SITE_CONFIG } from '$lib/config/site';

	let showPrivacy = $state(false);
</script>

<footer class="site-footer">
	<div class="container">
		<div class="site-footer__grid">
			<div class="site-footer__brand-col">
				<a href="/" aria-label="Willwarm, на главную" class="site-footer__logo-link">
					<Logo variant="horizontal" size="md" />
				</a>
				<p class="site-footer__summary">
					Поставка дизайнерских радиаторов отопления и климатических систем в Санкт-Петербурге и по всей России.
				</p>
			</div>

			<div class="site-footer__col">
				<h3 class="site-footer__title">Разделы</h3>
				<ul class="site-footer__list">
					<li><a href="/">Главная</a></li>
					<li><a href="/b2b">Для бизнеса (B2B)</a></li>
					<li><a href="/b2c">Для дома (B2C)</a></li>
					<li><a href="/#contact">Оставить заявку</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h3 class="site-footer__title">Связь</h3>
				<ul class="site-footer__list site-footer__list--contacts">
					<li>
						<a class="site-footer__contact-link" href={SITE_CONFIG.phoneHref}>
							<SocialIcon name="phone" size={16} />
							<span>{SITE_CONFIG.phoneDisplay}</span>
						</a>
					</li>
					<li>
						<a class="site-footer__contact-link" href={SITE_CONFIG.emailHref}>
							<SocialIcon name="email" size={16} />
							<span>{SITE_CONFIG.email}</span>
						</a>
					</li>
					<li>
						<a
							class="site-footer__contact-link"
							href={SITE_CONFIG.telegramHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							<SocialIcon name="telegram" size={16} />
							<span>Telegram: {SITE_CONFIG.telegramHandle}</span>
						</a>
					</li>
					<li>
						<a
							class="site-footer__contact-link"
							href={SITE_CONFIG.maxHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							<SocialIcon name="max" size={16} />
							<span>MAX: {SITE_CONFIG.maxHandle}</span>
						</a>
					</li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h3 class="site-footer__title">График и отгрузка</h3>
				<p class="site-footer__meta">{SITE_CONFIG.hours}</p>
				<p class="site-footer__meta">{SITE_CONFIG.address}</p>
			</div>
		</div>

		<div class="site-footer__bottom">
			<p class="site-footer__legal">{SITE_CONFIG.legalNote}</p>
			<button
				type="button"
				class="site-footer__policy-btn"
				aria-expanded={showPrivacy}
				onclick={() => (showPrivacy = !showPrivacy)}
			>
				{showPrivacy ? 'Скрыть политику по 152-ФЗ' : 'Обработка данных (152-ФЗ)'}
			</button>
		</div>

		{#if showPrivacy}
			<div class="site-footer__policy-box">
				<p>
					Отправляя заявку на сайте Willwarm, вы даете согласие на обработку указанных контактных данных исключительно для консультации, подбора оборудования и подготовки коммерческого предложения в соответствии с Федеральным законом № 152-ФЗ «О персональных данных». Данные не передаются третьим лицам, за исключением транспортного партнера при оформлении адресной доставки по вашему поручению.
				</p>
			</div>
		{/if}
	</div>
</footer>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.site-footer {
		background-color: $bg-obsidian;
		border-top: 1px solid $border-subtle;
		padding-block: clamp(3.5rem, 6vw, 5rem) 2.5rem;

		@include tablet {
			padding-bottom: 5.5rem;
		}

		&__grid {
			display: grid;
			grid-template-columns: 1.5fr 1fr 1.15fr 1.2fr;
			gap: 2.5rem;
			padding-bottom: 3rem;
			border-bottom: 1px solid $border-subtle;

			@include tablet {
				grid-template-columns: repeat(2, minmax(0, 1fr));
			}

			@include mobile {
				grid-template-columns: 1fr;
				gap: 2rem;
			}
		}

		&__logo-link {
			display: inline-block;
			color: $text-primary;
			margin-bottom: 1.25rem;
		}

		&__summary {
			font-size: $text-sm;
			color: $text-secondary;
			max-width: 34ch;
		}

		&__title {
			font-size: $text-sm;
			font-weight: 600;
			color: $text-primary;
			margin-bottom: 1rem;
		}

		&__list {
			display: flex;
			flex-direction: column;
			gap: 0.625rem;

			li {
				font-size: $text-sm;
				color: $text-secondary;
			}

			a {
				transition: color $duration-fast $ease-out;

				&:hover {
					color: $text-primary;
				}
			}

			&--contacts {
				gap: 0.75rem;
			}
		}

		&__contact-link {
			display: inline-flex;
			align-items: center;
			gap: 0.625rem;
			color: $text-secondary;

			:global(svg) {
				color: $text-primary;
				flex-shrink: 0;
				transition: color $duration-fast $ease-out;
			}

			&:hover {
				color: $text-primary;

				:global(svg) {
					color: $accent-ember-hover;
				}
			}
		}

		&__meta {
			font-size: $text-sm;
			color: $text-secondary;
			margin-bottom: 0.5rem;
		}

		&__bottom {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
			padding-top: 1.75rem;
		}

		&__legal {
			font-size: $text-sm;
			color: $text-muted;
		}

		&__policy-btn {
			background: none;
			border: none;
			padding: 0;
			font-size: $text-sm;
			color: $text-secondary;
			text-decoration: underline;
			text-underline-offset: 4px;
			cursor: pointer;
			transition: color $duration-fast $ease-out;

			&:hover {
				color: $text-primary;
			}
		}

		&__policy-box {
			margin-top: 1.25rem;
			padding: 1.25rem;
			background-color: $bg-monolith;
			border: 1px solid $border-subtle;
			border-radius: $radius-md;

			p {
				font-size: $text-sm;
				color: $text-secondary;
				max-width: 85ch;
			}
		}
	}
</style>
