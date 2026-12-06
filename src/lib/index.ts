export { default as InlineAnchor } from './components/InlineAnchor.svelte';
export { default as Ia } from './components/InlineAnchor.svelte';

export function pickRandom<const T>(array: readonly T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

export const SiteMeta = {
    copyrightTag: '© 2026 p(JZ)',
    version: 'v26.0.1-alpha',
    lastUpdated: '2026-12-04',
};
