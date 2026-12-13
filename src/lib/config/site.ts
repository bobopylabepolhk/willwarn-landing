export interface BrandPartner {
	name: string;
	logoKey: 'haier' | 'kzto' | 'zehnder' | 'arbonia' | 'rifar';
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
	supportEmail: 'support@willwarm.ru',
	supportEmailHref: 'mailto:support@willwarm.ru',
	legalNote:
		'ИП САВЧЕНКО АНАТОЛИЙ АНДРЕЕВИЧ, Санкт-Петербург. WILLWARM ',
	shippingPartner: {
		title: 'Отлаженная логистика и партнерский монтаж со скидкой',
		description:
			'Мы не держим розничный зал ради наценки и концентрируемся на прямых поставках оборудования, проверке комплектности и аккуратной доставке через профильного партнера. Монтаж передаём проверенному партнеру - клиентам WILLWARM скидки.'
	},
	// Product showcase media URLs in static/videos/ and static/images/
	productShowcase: {
		radiatorsVideoDesktopUrl: '/videos/videoplayback-1.mp4',
		radiatorsVideoMobileUrl: '/videos/videoplayback-1-mobile.mp4',
		radiatorsPoster: '/images/videoplayback-1-poster.jpg',
		acVideoDesktopUrl: '/videos/demovid-desktop.mp4',
		acVideoMobileUrl: '/videos/demovid-mobile.mp4',
		acPoster: '/images/demovid-poster.jpg'
	}
} as const;

export const BRAND_PARTNERS: BrandPartner[] = [
	{
		name: 'Haier',
		logoKey: 'haier',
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
		logoKey: 'kzto',
		logo: '/brand/partners/kzto.svg',
		logoVariant: 'tall',
		origin: 'Россия',
		category: 'Трубчатые радиаторы и конвекторы',
		isOfficialPartner: false,
		summary:
			'Российские стальные трубчатые радиаторы серий Гармония и Соэль, а также внутрипольные и напольные конвекторы под высокое давление городских сетей.'
	},
	{
		name: 'Zehnder',
		logoKey: 'zehnder',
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
		logoKey: 'arbonia',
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
		logoKey: 'rifar',
		logo: '/brand/partners/rifar.svg',
		logoVariant: 'badge',
		origin: 'Россия',
		category: 'Биметаллические и трубчатые радиаторы',
		isOfficialPartner: false,
		summary:
			'Надежные секционные и монолитные решения Base и Monolith для центрального отопления, а также дизайнерская трубчатая серия Tubog.'
	}
];
