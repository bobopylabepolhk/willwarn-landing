import { env } from '$env/dynamic/private';
import type { ContactPayload } from '$lib/types/contact';

export interface LeadNotificationResult {
	ok: boolean;
	id: string;
	transport: 'telegram' | 'webhook' | 'stdout-stub';
}

const CHANNEL_TITLES: Record<ContactPayload['channel'], string> = {
	phone: 'Телефон',
	max: 'MAX',
	telegram: 'Telegram',
	email: 'Email'
};

const SEGMENT_TITLES: Record<ContactPayload['segment'], string> = {
	general: 'Главная страница',
	b2b: 'B2B (партнеры и объекты)',
	b2c: 'B2C (частные клиенты)'
};

export async function notifyLead(payload: ContactPayload): Promise<LeadNotificationResult> {
	const id = `WW-${Date.now().toString(36).toUpperCase()}`;
	const submittedAt = new Date().toISOString();

	const telegramToken = env.TELEGRAM_BOT_TOKEN?.trim();
	const telegramChatId = env.TELEGRAM_CHAT_ID?.trim();
	const webhookUrl = env.LEAD_WEBHOOK_URL?.trim();

	if (telegramToken && telegramChatId) {
		const text = [
			`Новая заявка Willwarm (${id})`,
			`Раздел: ${SEGMENT_TITLES[payload.segment]}`,
			`Имя: ${payload.name.trim()}`,
			`Канал связи: ${CHANNEL_TITLES[payload.channel]}`,
			`Контакт: ${payload.contactValue.trim()}`,
			`Запрос: ${payload.request.trim()}`
		].join('\n');

		const res = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				chat_id: telegramChatId,
				text
			})
		});

		if (!res.ok) {
			throw new Error(`Telegram API responded with ${res.status}`);
		}

		return { ok: true, id, transport: 'telegram' };
	}

	if (webhookUrl) {
		const res = await fetch(webhookUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				id,
				submittedAt,
				segment: payload.segment,
				name: payload.name.trim(),
				channel: payload.channel,
				contactValue: payload.contactValue.trim(),
				request: payload.request.trim()
			})
		});

		if (!res.ok) {
			throw new Error(`Webhook responded with ${res.status}`);
		}

		return { ok: true, id, transport: 'webhook' };
	}

	console.info(
		'[willwarm:lead]',
		JSON.stringify({
			id,
			submittedAt,
			segment: payload.segment,
			name: payload.name.trim(),
			channel: payload.channel,
			contactValue: payload.contactValue.trim(),
			request: payload.request.trim()
		})
	);

	return { ok: true, id, transport: 'stdout-stub' };
}
