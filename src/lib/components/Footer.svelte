<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	import { SITE_CONFIG } from '$lib/config/site';

	const currentYear = new Date().getFullYear();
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
					<li><a href="/b2b">Для бизнеса</a></li>
					<li><a href="/b2c">Для дома</a></li>
					<li><a href="/#contact">Оставить заявку</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h3 class="site-footer__title">Контакты</h3>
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
							<span>{SITE_CONFIG.telegramHandle}</span>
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
							<span>{SITE_CONFIG.maxHandle}</span>
						</a>
					</li>
				</ul>
			</div>

			<div class="site-footer__col">
				<p class="site-footer__meta">Пн–Пт 09:00–19:00<br/>Сб 10:00–17:00</p>
				<p class="site-footer__meta">г. Санкт-Петербург, ТЦ "Василеостровский",  ул. Уральская 10 к.2 лит. А, секция 87Б</p>
			</div>
		</div>

		<div class="site-footer__bottom">
			<p class="site-footer__legal">ИП Савченко Анатолий Андреевич, Санкт-Петербург. <br/> WILLWARM© {currentYear} </p>
			<a class="site-footer__policy-link" href="/personal-data">
				Обработка персональных данных
			</a>
		</div>
	</div>
</footer>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.site-footer {
		background-color: $bg-canvas;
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
					color: $link-hover;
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
				color: $link-hover;

				:global(svg) {
					color: $accent-ember-text;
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

		&__policy-link {
			font-size: $text-sm;
			color: $text-secondary;
			text-decoration: underline;
			text-underline-offset: 4px;
			transition: color $duration-fast $ease-out;

			&:hover {
				color: $link-hover;
			}
		}
	}
</style>
