<script>
    import { Ia } from '#lib';
    import { page } from '$app/state';

    let status = $state(page.status);
    let attemptedPath = $state(page.url?.pathname || '/');
</script>

<svelte:head>
    <title>{status} Error | lanzoor.dev</title>
</svelte:head>

{#if status === 404}
    <section id="error-404" class="stretched">
        <a href="/" onclick={() => history.back()}>
            {'<-'} Back
        </a>

        <div class="main">
            <h1>resource not found</h1>

            <p>
                we couldn't find a resource located at
                <b>'{attemptedPath}'</b>.
            </p>

            <p>
                <b>try using the navigation panels above and below.</b>
                you may also <Ia href={attemptedPath}>try again</Ia>.
            </p>
        </div>
    </section>
{:else}{/if}

<style lang="css">
    #error-404 {
        background: linear-gradient(to bottom, rgba(255, 100, 0, 0.1), transparent 800px);
    }

    #error-404 .main {
        text-align: center;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2em;
    }

    #error-404 .main h1 {
        color: rgb(255, 213, 0);
        text-shadow: 0 0 20px rgba(255, 136, 0, 0.5);
    }
</style>
