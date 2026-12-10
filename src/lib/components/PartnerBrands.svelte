<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { BRAND_PARTNERS } from '$lib/config/site';

	interface Props {
		id?: string;
		heading: string;
		description: string;
	}

	let { id = 'brands', heading, description }: Props = $props();
</script>

<section {id} class="brands-section" aria-labelledby={`${id}-heading`}>
	<div class="container">
		<div class="brands-section__header" use:reveal>
			<h2 id={`${id}-heading`}>{heading}</h2>
			<p class="brands-section__intro">{description}</p>
		</div>

		<ul class="brands-list">
			{#each BRAND_PARTNERS as brand, i (brand.name)}
				<li
					class="brands-list__item"
					class:is-partner={brand.isOfficialPartner}
					use:reveal={{ delay: i * 50 }}
				>
					<div class="brands-list__brand">
						<img
							src={brand.logo}
							alt={brand.name}
							class="brands-list__logo brands-list__logo--{brand.logoVariant}"
						/>
						<span class="brands-list__origin" class:is-partner={brand.isOfficialPartner}>
							{brand.origin} · {brand.category}
						</span>
					</div>
					<p class="brands-list__summary">{brand.summary}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.brands-section {
		padding-block: clamp(4.5rem, 8vw, 7rem);
		border-top: 1px solid $border-subtle;

		&__header {
			display: flex;
			align-items: flex-end;
			justify-content: space-between;
			gap: 2rem;
			margin-bottom: 3rem;

			@include tablet {
				flex-direction: column;
				align-items: flex-start;
			}
		}

		&__intro {
			max-width: 48ch;
		}
	}

	.brands-list {
		border-top: 1px solid $border-subtle;

		&__item {
			display: grid;
			grid-template-columns: 1fr 1.35fr;
			gap: 2rem;
			padding-block: 1.75rem;
			padding-left: 1.25rem;
			border-bottom: 1px solid $border-subtle;
			border-left: 2px solid transparent;
			align-items: start;

			&.is-partner {
				border-left-color: $accent-ember;
			}

			@include tablet {
				grid-template-columns: 1fr;
				gap: 0.75rem;
			}
		}

		&__brand {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.75rem;
		}

		&__logo {
			display: block;
			width: auto;
			object-fit: contain;
			object-position: left center;

			&--wide {
				height: 30px;
			}

			&--tall {
				height: 36px;
			}

			&--badge {
				height: 34px;
			}
		}

		&__origin {
			font-size: $text-sm;
			color: $text-muted;

			&.is-partner {
				color: $accent-ember-hover;
				font-weight: 500;
			}
		}

		&__summary {
			color: $text-secondary;
		}
	}
</style>
