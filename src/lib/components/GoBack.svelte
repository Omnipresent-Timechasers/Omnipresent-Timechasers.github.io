<script lang="ts">
    import { Ia } from '#lib';
    import { page } from '$app/state';

    let {
        targetName,
    }: {
        targetName?: string;
    } = $props();

    const parentPath = $derived(page.url.pathname.replace(/\/[^/]+\/?$/, '/'));
</script>

<Ia href={parentPath ?? '../'}>../ go back{targetName ? `to ${targetName}` : ''}</Ia>
