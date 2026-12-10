export type ContactChannel = 'phone' | 'max' | 'telegram' | 'email';
export type LeadSegment = 'general' | 'b2b' | 'b2c';

export interface ContactPayload {
	name: string;
	request: string;
	channel: ContactChannel;
	contactValue: string;
	consent: boolean;
	segment: LeadSegment;
	website?: string; // honeypot
}

export type ContactValidationErrors = Partial<
	Record<'name' | 'request' | 'channel' | 'contactValue' | 'consent', string>
>;

export interface ChannelMeta {
	id: ContactChannel;
	label: string;
	inputLabel: string;
	placeholder: string;
	inputType: 'tel' | 'text' | 'email';
	inputMode: 'tel' | 'text' | 'email';
	hint: string;
}

export const CONTACT_CHANNELS: ChannelMeta[] = [
	{
		id: 'phone',
		label: 'Телефон',
		inputLabel: 'Номер телефона',
		placeholder: '+7 (921) 000-00-00',
		inputType: 'tel',
		inputMode: 'tel',
		hint: 'Позвоним в рабочее время и уточним детали поставки'
	},
	{
		id: 'max',
		label: 'MAX',
		inputLabel: 'Ник или телефон в MAX',
		placeholder: '@username или +7 921 000-00-00',
		inputType: 'text',
		inputMode: 'text',
		hint: 'Напишем в мессенджер MAX и приложим подборку вариантов'
	},
	{
		id: 'telegram',
		label: 'Telegram',
		inputLabel: 'Логин или номер в Telegram',
		placeholder: '@username или +7 921 000-00-00',
		inputType: 'text',
		inputMode: 'text',
		hint: 'Удобно для обмена планировками, спецификациями и счетами'
	},
	{
		id: 'email',
		label: 'Email',
		inputLabel: 'Электронная почта',
		placeholder: 'name@company.ru',
		inputType: 'email',
		inputMode: 'email',
		hint: 'Отправим коммерческое предложение или смету с НДС'
	}
];

const PHONE_REGEX = /^[+\d()\s-]{7,22}$/;
const HANDLE_OR_PHONE_REGEX = /^(@?[a-zA-Z0-9_.-]{3,64}|[+\d()\s-]{7,22})$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(payload: ContactPayload): ContactValidationErrors {
	const errors: ContactValidationErrors = {};

	const name = payload.name.trim();
	const request = payload.request.trim();
	const contactValue = payload.contactValue.trim();

	if (name.length < 2) {
		errors.name = 'Укажите ваше имя (минимум 2 символа).';
	} else if (name.length > 100) {
		errors.name = 'Имя не должно превышать 100 символов.';
	}

	if (request.length < 5) {
		errors.request = 'Кратко опишите задачу или нужное оборудование.';
	} else if (request.length > 2000) {
		errors.request = 'Текст запроса слишком длинный (до 2000 символов).';
	}

	if (!['phone', 'max', 'telegram', 'email'].includes(payload.channel)) {
		errors.channel = 'Выберите удобный способ связи.';
	}

	if (!contactValue) {
		errors.contactValue = 'Укажите контактные данные для выбранного канала.';
	} else if (payload.channel === 'phone') {
		const digits = contactValue.replace(/\D/g, '');
		if (!PHONE_REGEX.test(contactValue) || digits.length < 10) {
			errors.contactValue = 'Введите корректный номер телефона (от 10 цифр).';
		}
	} else if (payload.channel === 'email') {
		if (!EMAIL_REGEX.test(contactValue)) {
			errors.contactValue = 'Введите корректный адрес электронной почты.';
		}
	} else if (payload.channel === 'max' || payload.channel === 'telegram') {
		if (!HANDLE_OR_PHONE_REGEX.test(contactValue)) {
			errors.contactValue = 'Укажите ник (@username) или привязанный номер телефона.';
		}
	}

	if (!payload.consent) {
		errors.consent = 'Необходимо согласие на обработку персональных данных по 152-ФЗ.';
	}

	return errors;
}
