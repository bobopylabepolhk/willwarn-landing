import { tick } from 'svelte';
import { animateThemeSwitch, type Theme } from '$lib/utils/themeTransition';

export type { Theme };
export type ThemeSource = 'system' | 'user';

const STORAGE_KEY = 'willwarm-theme';
const META_COLORS: Record<Theme, string> = {
	dark: '#0A0A0A',
	light: '#FFFFFF'
};

let currentTheme = $state<Theme>(getInitialTheme());
let themeSource = $state<ThemeSource>(getInitialSource());
let transitioning = $state(false);

function getInitialTheme(): Theme {
	if (typeof document !== 'undefined') {
		const attr = document.documentElement.dataset.theme;
		if (attr === 'light' || attr === 'dark') return attr;
	}
	if (typeof window !== 'undefined') {
		return readStoredTheme() ?? getSystemTheme();
	}
	return 'dark';
}

function getInitialSource(): ThemeSource {
	if (typeof document !== 'undefined') {
		const src = document.documentElement.dataset.themeSource;
		if (src === 'user' || src === 'system') return src;
	}
	if (typeof window !== 'undefined') {
		return readStoredTheme() ? 'user' : 'system';
	}
	return 'system';
}

function readStoredTheme(): Theme | null {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return raw === 'light' || raw === 'dark' ? raw : null;
	} catch {
		return null;
	}
}

function writeStoredTheme(theme: Theme) {
	try {
		window.localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		// Ignore storage restrictions (private mode / blocked cookies)
	}
}

function getSystemTheme(): Theme {
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyDomTheme(theme: Theme, source: ThemeSource) {
	currentTheme = theme;
	themeSource = source;

	if (typeof document === 'undefined') return;

	const root = document.documentElement;
	root.dataset.theme = theme;
	root.dataset.themeSource = source;

	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute('content', META_COLORS[theme]);
	}
}

export const themeState = {
	get current() {
		return currentTheme;
	},
	get source() {
		return themeSource;
	},
	get isTransitioning() {
		return transitioning;
	}
};

export function initTheme(): () => void {
	if (typeof window === 'undefined') return () => {};

	const stored = readStoredTheme();
	if (stored) {
		applyDomTheme(stored, 'user');
	} else {
		applyDomTheme(getSystemTheme(), 'system');
	}

	const mq = window.matchMedia('(prefers-color-scheme: light)');
	const handleMediaChange = (event: MediaQueryListEvent) => {
		// Only follow OS theme when user has never overridden it
		if (readStoredTheme() !== null || themeSource === 'user') return;
		applyDomTheme(event.matches ? 'light' : 'dark', 'system');
	};

	const handleStorage = (event: StorageEvent) => {
		if (event.key !== STORAGE_KEY) return;
		if (event.newValue === 'light' || event.newValue === 'dark') {
			applyDomTheme(event.newValue, 'user');
		} else if (event.newValue === null) {
			applyDomTheme(getSystemTheme(), 'system');
		}
	};

	mq.addEventListener('change', handleMediaChange);
	window.addEventListener('storage', handleStorage);

	return () => {
		mq.removeEventListener('change', handleMediaChange);
		window.removeEventListener('storage', handleStorage);
	};
}

export async function toggleTheme(originEl?: HTMLElement | null): Promise<void> {
	if (typeof window === 'undefined') return;

	const nextTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark';
	writeStoredTheme(nextTheme);

	transitioning = true;
	try {
		await animateThemeSwitch(nextTheme, originEl, async (theme) => {
			applyDomTheme(theme, 'user');
			await tick();
		});
	} finally {
		transitioning = false;
	}
}
