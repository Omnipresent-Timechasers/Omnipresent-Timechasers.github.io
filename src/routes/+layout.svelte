<script lang="ts">
    import type { LayoutProps } from './$types';
    import '../app.css';
    import TopPanel from '#lib/components/TopPanel.svelte';
    import FooterPanel from '#lib/components/FooterPanel.svelte';

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="icon" type="image/png" href="/assets/otc.png" />
</svelte:head>

<TopPanel />

<main>
    {@render children()}
</main>

<FooterPanel />
