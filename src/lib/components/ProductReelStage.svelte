<script lang="ts">
    import { reveal } from "$lib/actions/reveal";
    import VideoShowcase from "$lib/components/VideoShowcase.svelte";
    import { SITE_CONFIG } from "$lib/config/site";

    type ReelKey = "ac" | "radiators";

    interface ReelItem {
        id: ReelKey;
        tabLabel: string;
        title: string;
        brands: string;
        description: string;
        poster: string;
        desktopVideoUrl: string | null;
        mobileVideoUrl: string | null;
        alt: string;
    }

    const reels: ReelItem[] = [
        {
            id: "radiators",
            tabLabel: "Дизайнерские радиаторы",
            title: "Точная геометрия стали и теплоотдача под интерьер",
            brands: "КЗТО, Zehnder, Arbonia, Rifar",
            description:
                "Вертикальные и горизонтальные трубчатые модели, внутрипольные конвекторы и биметаллические секции под рабочее давление городских сетей Санкт-Петербурга и автономных домов.",
            poster: SITE_CONFIG.productShowcase.radiatorsPoster,
            desktopVideoUrl:
                SITE_CONFIG.productShowcase.radiatorsVideoDesktopUrl,
            mobileVideoUrl: SITE_CONFIG.productShowcase.radiatorsVideoMobileUrl,
            alt: "Демонстрация стального трубчатого радиатора в темной студии",
        },
        {
            id: "ac",
            tabLabel: "Климат от Haier",
            title: "Надежные климатические блоки и сплит-системы для дома и бизнеса",
            brands: "Haier (официальный партнер)",
            description:
                "Бытовые сплит-системы, мульти-сплит комплексы, полупромышленные и тепловые насосы Haier. Официальная поставка, заводская гарантия и подбор мощности по площади и нагрузке.",
            poster: SITE_CONFIG.productShowcase.acPoster,
            desktopVideoUrl: SITE_CONFIG.productShowcase.acVideoDesktopUrl,
            mobileVideoUrl: SITE_CONFIG.productShowcase.acVideoMobileUrl,
            alt: "Демонстрация наружного климатического блока Haier в темной студии",
        },
    ];

    let activeKey = $state<ReelKey>("radiators");

    const current = $derived(
        reels.find((item) => item.id === activeKey) ?? reels[0],
    );
</script>

<section class="reel-stage" aria-labelledby="reel-stage-heading">
    <div class="container">
        <div class="reel-stage__header" use:reveal>
            <div class="reel-stage__heading-wrap">
                <h2 id="reel-stage-heading">Инженерная эстетика в деталях</h2>
                <p class="reel-stage__intro">
                    Поможём подобрать идеальные отопительные приборы и
                    климатические системы. Привезём товар любой товар из линейки по запросу, поможем с доставкой и установкой.
                </p>
            </div>

            <div
                class="reel-stage__tabs"
                role="tablist"
                aria-label="Направление оборудования"
            >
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

        <div class="reel-stage__frame" use:reveal={{ delay: 90 }}>
            <div class="reel-stage__stage">
                {#each reels as item (item.id)}
                    <div
                        class="reel-stage__panel"
                        class:is-active={activeKey === item.id}
                        aria-hidden={activeKey !== item.id}
                    >
                        <VideoShowcase
                            src={item.desktopVideoUrl}
                            mobileSrc={item.mobileVideoUrl}
                            poster={item.poster}
                            alt={item.alt}
                            aspectRatio="16 / 9"
                            preload="auto"
                            active={activeKey === item.id}
                            deactivateDelayMs={280}
                        />
                    </div>
                {/each}
            </div>

            <div class="reel-stage__caption">
                <div class="reel-stage__caption-main">
                    <h3>{current.title}</h3>
                    <p>{current.description}</p>
                </div>
                <div class="reel-stage__caption-brands">
                    <span class="reel-stage__brands-label">
                        Линейка брендов
                    </span>
                    <span class="reel-stage__brands-value">
                        {current.brands}
                    </span>
                </div>
            </div>
        </div>
    </div>
</section>

<style lang="scss">
    @use "tokens" as *;
    @use "mixins" as *;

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
            background-color: $bg-surface;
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
            background-color: $bg-surface;
            border: 1px solid $border-subtle;
            border-radius: $radius-lg;
            overflow: hidden;
        }

        &__stage {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            background-color: $bg-media-frame;
        }

        &__panel {
            grid-area: 1 / 1 / 2 / 2;
            opacity: 0;
            z-index: 1;
            pointer-events: none;
            transition: opacity 260ms $ease-out;

            &.is-active {
                opacity: 1;
                z-index: 2;
                pointer-events: auto;
            }

            @include reduced-motion {
                transition: none;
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
