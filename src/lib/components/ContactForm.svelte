<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import {
		CONTACT_CHANNELS,
		validateContactPayload,
		type ContactChannel,
		type ContactValidationErrors,
		type LeadSegment
	} from '$lib/types/contact';

	interface Props {
		id?: string;
		segment?: LeadSegment;
		heading?: string;
		subheading?: string;
		requestPlaceholder?: string;
		prefillRequest?: string;
	}

	let {
		id = 'contact',
		segment = 'general',
		heading = 'Обсудить подбор и поставку',
		subheading = 'Укажите задачу и удобный канал связи. Отдел продаж в Санкт-Петербурге подготовит расчет и свяжется с вами без навязчивых звонков.',
		requestPlaceholder = 'Укажите тип помещения и площадь, нужное оборудование (радиаторы или кондиционер), желаемые бренды и сроки.\nНапример: квартира 68 кв. м, центральное отопление, 3 радиатора КЗТО и сплит-система Haier в спальню.',
		prefillRequest = ''
	}: Props = $props();

	let name = $state('');
	let requestText = $state('');
	let channel = $state<ContactChannel>('phone');
	let contactValue = $state('');
	let consent = $state(false);
	let website = $state(''); // honeypot
	let showPolicyDetails = $state(false);

	let errors = $state<ContactValidationErrors>({});
	let serverError = $state('');
	let isSubmitting = $state(false);
	let submittedResult = $state<{ id: string; channelLabel: string } | null>(null);

	$effect(() => {
		if (prefillRequest) {
			requestText = prefillRequest;
		}
	});

	const activeChannelMeta = $derived(
		CONTACT_CHANNELS.find((c) => c.id === channel) ?? CONTACT_CHANNELS[0]
	);

	function selectChannel(next: ContactChannel) {
		channel = next;
		if (errors.contactValue) {
			const nextErrors = { ...errors };
			delete nextErrors.contactValue;
			errors = nextErrors;
		}
	}

	function resetForm() {
		submittedResult = null;
		name = '';
		requestText = '';
		contactValue = '';
		consent = false;
		errors = {};
		serverError = '';
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		serverError = '';

		const payload = {
			name,
			request: requestText,
			channel,
			contactValue,
			consent,
			segment,
			website
		};

		const clientErrors = validateContactPayload(payload);
		if (Object.keys(clientErrors).length > 0) {
			errors = clientErrors;
			return;
		}

		errors = {};
		isSubmitting = true;

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});

			const data = (await response.json()) as {
				ok?: boolean;
				id?: string;
				message?: string;
				errors?: ContactValidationErrors;
			};

			if (!response.ok || !data.ok) {
				if (data.errors) {
					errors = data.errors;
				}
				serverError = data.message ?? 'Проверьте корректность введенных данных.';
				return;
			}

			submittedResult = {
				id: data.id ?? 'WW-NEW',
				channelLabel: activeChannelMeta.label
			};
		} catch {
			serverError = 'Ошибка соединения. Повторите попытку через несколько секунд.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<section {id} class="contact-section" aria-labelledby={`${id}-heading`}>
	<div class="container">
		<div class="contact-section__layout">
			<div class="contact-section__info" use:reveal>
				<h2 id={`${id}-heading`}>{heading}</h2>
				<p class="contact-section__lead">{subheading}</p>

				<dl class="contact-section__notes">
					<div class="contact-section__note-row">
						<dt>Бренды в поставке</dt>
						<dd>Официальный партнер Haier. Также поставляем радиаторы КЗТО, Zehnder, Arbonia, Rifar.</dd>
					</div>
					<div class="contact-section__note-row">
						<dt>Формат работы</dt>
						<dd>Подбор и продажа оборудования без монтажа. Доставка транспортным партнером по Санкт-Петербургу и РФ.</dd>
					</div>
				</dl>
			</div>

			<div class="contact-card" use:reveal={{ delay: 90 }}>
				{#if submittedResult}
					<div class="contact-success" role="status" aria-live="polite">
						<h3>Заявка {submittedResult.id} принята</h3>
						<p>
							Менеджер Willwarm изучит ваш запрос и свяжется выбранным способом ({submittedResult.channelLabel}) в рабочее время.
						</p>
						<button type="button" class="btn-primary" onclick={resetForm}>
							Отправить еще один запрос
						</button>
					</div>
				{:else}
					<form class="contact-form" novalidate onsubmit={handleSubmit}>
						<div class="sr-only" aria-hidden="true">
							<label for={`${id}-website`}>Оставьте это поле пустым</label>
							<input
								id={`${id}-website`}
								type="text"
								name="website"
								tabindex="-1"
								autocomplete="off"
								bind:value={website}
							/>
						</div>

						<div class="form-field">
							<label class="form-field__label" for={`${id}-name`}>Ваше имя</label>
							<input
								id={`${id}-name`}
								type="text"
								name="name"
								autocomplete="name"
								placeholder="Алексей"
								class="form-field__input"
								class:has-error={Boolean(errors.name)}
								aria-invalid={Boolean(errors.name)}
								bind:value={name}
							/>
							{#if errors.name}
								<p class="form-field__error" role="alert">{errors.name}</p>
							{/if}
						</div>

						<div class="form-field">
							<label class="form-field__label" for={`${id}-request`}>Ваш запрос</label>
							<textarea
								id={`${id}-request`}
								name="request"
								rows="5"
								placeholder={requestPlaceholder}
								class="form-field__textarea"
								class:has-error={Boolean(errors.request)}
								aria-invalid={Boolean(errors.request)}
								bind:value={requestText}
							></textarea>
							{#if errors.request}
								<p class="form-field__error" role="alert">{errors.request}</p>
							{/if}
						</div>

						<div class="form-field">
							<span id={`${id}-channel-label`} class="form-field__label">Удобный способ связи</span>
							<div class="channel-grid" role="radiogroup" aria-labelledby={`${id}-channel-label`}>
								{#each CONTACT_CHANNELS as item (item.id)}
									<label class="channel-option" class:is-selected={channel === item.id}>
										<input
											type="radio"
											name="channel"
											value={item.id}
											checked={channel === item.id}
											onchange={() => selectChannel(item.id)}
										/>
										<span class="channel-option__title">{item.label}</span>
									</label>
								{/each}
							</div>
						</div>

						<div class="form-field">
							<label class="form-field__label" for={`${id}-contact-value`}>
								{activeChannelMeta.inputLabel}
							</label>
							<input
								id={`${id}-contact-value`}
								type={activeChannelMeta.inputType}
								inputmode={activeChannelMeta.inputMode}
								name="contactValue"
								placeholder={activeChannelMeta.placeholder}
								class="form-field__input"
								class:has-error={Boolean(errors.contactValue)}
								aria-invalid={Boolean(errors.contactValue)}
								bind:value={contactValue}
							/>
							<p class="form-field__hint">{activeChannelMeta.hint}</p>
							{#if errors.contactValue}
								<p class="form-field__error" role="alert">{errors.contactValue}</p>
							{/if}
						</div>

						<div class="consent-block">
							<label class="consent-check">
								<input type="checkbox" name="consent" bind:checked={consent} />
								<span class="consent-check__text">
									Согласен на обработку персональных данных
								</span>
							</label>
							<button
								type="button"
								class="consent-policy-toggle"
								aria-expanded={showPolicyDetails}
								onclick={() => (showPolicyDetails = !showPolicyDetails)}
							>
								{showPolicyDetails ? 'Скрыть условия' : 'Подробнее об обработке данных'}
							</button>
							{#if showPolicyDetails}
								<p class="consent-policy-text">
									Контактные данные используются только для ответа на ваш запрос, расчета стоимости оборудования и согласования условий доставки по Санкт-Петербургу и России.
								</p>
							{/if}
							{#if errors.consent}
								<p class="form-field__error" role="alert">{errors.consent}</p>
							{/if}
						</div>

						{#if serverError}
							<p class="form-server-error" role="alert">{serverError}</p>
						{/if}

						<button type="submit" class="btn-primary contact-form__submit" disabled={isSubmitting}>
							{isSubmitting ? 'Отправляем заявку...' : 'Отправить заявку'}
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	@use 'tokens' as *;
	@use 'mixins' as *;

	.contact-section {
		padding-block: clamp(4.5rem, 8vw, 7.5rem);
		border-top: 1px solid $border-subtle;

		&__layout {
			display: grid;
			grid-template-columns: 1fr 1.15fr;
			gap: clamp(2.5rem, 5vw, 5rem);
			align-items: start;

			@include tablet {
				grid-template-columns: 1fr;
			}
		}

		&__info {
			display: flex;
			flex-direction: column;
			gap: 1.25rem;
		}

		&__lead {
			color: $text-secondary;
		}

		&__notes {
			margin-top: 1rem;
			display: flex;
			flex-direction: column;
			border-top: 1px solid $border-subtle;
		}

		&__note-row {
			padding-block: 1.25rem;
			border-bottom: 1px solid $border-subtle;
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

	.contact-card {
		background-color: $bg-monolith;
		border: 1px solid $border-subtle;
		border-radius: $radius-lg;
		padding: clamp(1.5rem, 3.5vw, 2.75rem);
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.375rem;

		&__submit {
			width: 100%;
			margin-top: 0.25rem;
		}
	}

	.form-field {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;

		&__label {
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			color: $text-primary;
		}

		&__input,
		&__textarea {
			width: 100%;
			padding: 0.875rem 1rem;
			background-color: $bg-control;
			border: 1px solid $border-subtle;
			border-radius: $radius-md;
			color: $text-primary;
			font-size: $text-body;
			transition:
				border-color $duration-fast $ease-out,
				background-color $duration-fast $ease-out;

			&::placeholder {
				color: $text-muted;
			}

			&:hover {
				border-color: $border-strong;
			}

			&:focus {
				outline: none;
				border-color: $accent-ember;
				background-color: $bg-hover;
			}

			&.has-error {
				border-color: $status-error;
			}
		}

		&__textarea {
			resize: vertical;
			min-height: 128px;
		}

		&__hint {
			font-size: $text-sm;
			color: $text-muted;
		}

		&__error {
			font-size: $text-sm;
			color: $status-error;
		}
	}

	.channel-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.5rem;

		@include mobile {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.channel-option {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.8125rem 0.75rem;
		background-color: $bg-control;
		border: 1px solid $border-subtle;
		border-radius: $radius-md;
		cursor: pointer;
		transition:
			background-color $duration-fast $ease-out,
			border-color $duration-fast $ease-out,
			color $duration-fast $ease-out;

		input {
			position: absolute;
			opacity: 0;
			inset: 0;
			margin: 0;
			cursor: pointer;
		}

		&:hover:not(.is-selected) {
			background-color: $bg-hover;
			border-color: $border-strong;
		}

		&.is-selected {
			background-color: $accent-ember-tint;
			border-color: $accent-ember-border;

			.channel-option__title {
				color: $text-primary;
			}
		}

		&:has(input:focus-visible) {
			@include focus-ring;
		}

		&__title {
			font-family: $font-display;
			font-size: $text-sm;
			font-weight: 600;
			color: $text-secondary;
			transition: color $duration-fast $ease-out;
		}
	}

	.consent-block {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.consent-check {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		cursor: pointer;

		input[type='checkbox'] {
			appearance: none;
			width: 1.125rem;
			height: 1.125rem;
			margin: 0.125rem 0 0 0;
			flex-shrink: 0;
			border-radius: 4px;
			border: 1px solid $border-strong;
			background-color: $bg-control;
			cursor: pointer;
			position: relative;
			transition:
				background-color $duration-fast $ease-out,
				border-color $duration-fast $ease-out;

			&:checked {
				background-color: $accent-ember;
				border-color: $accent-ember;

				&::after {
					content: '';
					position: absolute;
					left: 5px;
					top: 2px;
					width: 5px;
					height: 9px;
					border: solid #ffffff;
					border-width: 0 2px 2px 0;
					transform: rotate(45deg);
				}
			}
		}

		&__text {
			font-size: $text-sm;
			color: $text-secondary;
			line-height: 1.45;
		}
	}

	.consent-policy-toggle {
		align-self: flex-start;
		margin-left: 0;
		background: none;
		border: none;
		padding: 0;
		font-size: $text-sm;
		color: $text-muted;
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
		transition: color $duration-fast $ease-out;

		&:hover {
			color: $text-secondary;
		}
	}

	.consent-policy-text {
		margin-left: 0;
		font-size: $text-sm;
		color: $text-muted;
	}

	.form-server-error {
		padding: 0.875rem 1rem;
		background-color: $status-error-tint;
		border: 1px solid rgba(248, 113, 113, 0.35);
		border-radius: $radius-md;
		font-size: $text-sm;
		color: $status-error;
	}

	.contact-success {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
		padding-block: 1rem;

		h3 {
			font-size: $text-heading;
			line-height: 1.15;
		}

		p {
			color: $text-secondary;
		}
	}
</style>
