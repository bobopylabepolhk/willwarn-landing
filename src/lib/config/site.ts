export interface BrandPartner {
	name: string;
	logo: string;
	logoVariant: 'wide' | 'tall' | 'badge';
	origin: string;
	category: string;
	isOfficialPartner: boolean;
	summary: string;
}

export const SITE_CONFIG = {
	brandName: 'Willwarm',
	city: 'Санкт-Петербург',
	regionLabel: 'Санкт-Петербург и Ленинградская область',
	phoneDisplay: '+7 (812) 000-00-00',
	phoneHref: 'tel:+78120000000',
	telegramHandle: '@willwarm_spb',
	telegramHref: 'https://t.me/willwarm_spb',
	maxHandle: '@willwarm_spb',
	maxHref: 'https://max.ru',
	email: 'sales@willwarm.ru',
	emailHref: 'mailto:sales@willwarm.ru',
	hours: 'Пн–Пт 09:00–19:00, Сб 10:00–17:00',
	address: 'Санкт-Петербург, адрес склада и офиса уточняется при оформлении отгрузки',
	legalNote: 'ИП / ООО «Уиллварм», Санкт-Петербург. Поставка климатического и отопительного оборудования без монтажных работ.',
	shippingPartner: {
		title: 'Отлаженная логистика с профильным транспортным партнером',
		description:
			'Мы не занимаемся монтажом и не держим розничный зал ради наценки. Все ресурсы сосредоточены на прямых поставках оборудования, проверке комплектности и аккуратной доставке через проверенного партнера по Санкт-Петербургу, Ленинградской области и регионам России.'
	},
	// Drop rendered .mp4 product videos into static/videos/ and set these URLs when ready.
	productShowcase: {
		radiatorsVideoUrl: null as string | null,
		radiatorsPoster: '/images/showcase-radiator-render.jpg',
		acVideoDesktopUrl: '/videos/demovid-desktop.mp4',
		acVideoMobileUrl: '/videos/demovid-mobile.mp4',
		acPoster: '/images/demovid-poster.jpg'
	}
} as const;

export const BRAND_PARTNERS: BrandPartner[] = [
	{
		name: 'Haier',
		logo: '/brand/partners/haier.svg',
		logoVariant: 'wide',
		origin: 'Официальный партнер',
		category: 'Кондиционирование и климат',
		isOfficialPartner: true,
		summary:
			'Инверторные сплит-системы, мульти-сплит комплексы и полупромышленное климатическое оборудование с заводской поддержкой.'
	},
	{
		name: 'КЗТО',
		logo: '/brand/partners/kzto.svg',
		logoVariant: 'tall',
		origin: 'Официальный партнер',
		category: 'Трубчатые радиаторы и конвекторы',
		isOfficialPartner: true,
		summary:
			'Российские стальные трубчатые радиаторы серий Гармония и Соэль, а также внутрипольные и напольные конвекторы под высокое давление городских сетей.'
	},
	{
		name: 'Zehnder',
		logo: '/brand/partners/zehnder.svg',
		logoVariant: 'wide',
		origin: 'Швейцария и Германия',
		category: 'Дизайнерские трубчатые радиаторы',
		isOfficialPartner: false,
		summary:
			'Эталонные трубчатые радиаторы Charleston, точная лазерная сварка, широкая линейка типоразмеров и окраска по палитре RAL.'
	},
	{
		name: 'Arbonia',
		logo: '/brand/partners/arbonia.svg',
		logoVariant: 'wide',
		origin: 'Германия и Швейцария',
		category: 'Стальные трубчатые радиаторы',
		isOfficialPartner: false,
		summary:
			'Толстостенные трубчатые приборы с высокой теплоотдачей для жилых и коммерческих интерьеров с индивидуальными подключениями.'
	},
	{
		name: 'Rifar',
		logo: '/brand/partners/rifar.svg',
		logoVariant: 'badge',
		origin: 'Россия',
		category: 'Биметаллические и трубчатые радиаторы',
		isOfficialPartner: false,
		summary:
			'Надежные секционные и монолитные решения Base и Monolith для центрального отопления, а также дизайнерская трубчатая серия Tubog.'
	}
];
