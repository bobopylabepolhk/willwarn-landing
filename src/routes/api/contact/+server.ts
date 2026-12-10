import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { notifyLead } from '$lib/server/leadNotifier';
import { validateContactPayload, type ContactPayload } from '$lib/types/contact';

export const POST: RequestHandler = async ({ request }) => {
	let raw: unknown;
	try {
		raw = await request.json();
	} catch {
		return json(
			{
				ok: false,
				message: 'Некорректный формат запроса.'
			},
			{ status: 400 }
		);
	}

	if (!raw || typeof raw !== 'object') {
		return json({ ok: false, message: 'Пустые данные формы.' }, { status: 400 });
	}

	const body = raw as Record<string, unknown>;

	// Silently accept honeypot-triggered submissions without forwarding
	if (typeof body.website === 'string' && body.website.trim().length > 0) {
		return json({ ok: true, id: 'WW-FILTERED', channel: 'phone' }, { status: 200 });
	}

	const payload: ContactPayload = {
		name: typeof body.name === 'string' ? body.name : '',
		request: typeof body.request === 'string' ? body.request : '',
		channel:
			body.channel === 'phone' ||
			body.channel === 'max' ||
			body.channel === 'telegram' ||
			body.channel === 'email'
				? body.channel
				: 'phone',
		contactValue: typeof body.contactValue === 'string' ? body.contactValue : '',
		consent: body.consent === true,
		segment:
			body.segment === 'b2b' || body.segment === 'b2c' || body.segment === 'general'
				? body.segment
				: 'general'
	};

	const errors = validateContactPayload(payload);
	if (Object.keys(errors).length > 0) {
		return json(
			{
				ok: false,
				message: 'Проверьте заполнение полей формы.',
				errors
			},
			{ status: 400 }
		);
	}

	try {
		const result = await notifyLead(payload);
		return json({
			ok: true,
			id: result.id,
			channel: payload.channel,
			stub: result.transport === 'stdout-stub'
		});
	} catch (err) {
		console.error('[willwarm:lead:error]', err);
		return json(
			{
				ok: false,
				message: 'Не удалось отправить заявку. Попробуйте еще раз или напишите нам напрямую.'
			},
			{ status: 502 }
		);
	}
};
