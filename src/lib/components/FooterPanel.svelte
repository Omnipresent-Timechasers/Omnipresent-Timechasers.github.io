<script>
    import { Ia, SiteMeta } from '#lib';
</script>

<section id="footer-panel">
    <h1>OTC Website</h1>

    <footer>
        {SiteMeta.copyrightTag} ⬩ Do not redistribute.<br />
        <code>{SiteMeta.version}</code>, last updated <code>{SiteMeta.lastUpdated}</code><br />
        clanker-free website, built with <Ia
            external
            href="https://svelte.dev/docs/kit/introduction"
        >
            SvelteKit
        </Ia>
    </footer>
</section>

<style>
    #footer-panel {
        border-top: 5px solid rgb(255, 213, 0);
        box-shadow: inset 0 10px 20px rgba(255, 174, 0, 0.5);
    }

    #footer-panel footer {
        text-align: center;
        font-size: 0.8em;
        opacity: 0.8;
    }
</style>
