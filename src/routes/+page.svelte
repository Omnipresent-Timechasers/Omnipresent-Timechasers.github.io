<script lang="ts">
    import { onMount } from 'svelte';

    let currentIndex = $state(1);

    onMount(() => {
        const interval = setInterval(() => {
            currentIndex += 1;

            if (currentIndex > 4) currentIndex = 1;
            console.log(currentIndex);
        }, 2500);

        return () => clearInterval(interval);
    });
</script>

<svelte:head>
    <title>welcome! | OTC</title>
</svelte:head>

<section id="intro" class="color-reset">
    <div class="left">
        <div class="acronym">
            <!--
                ok so the reason why i use ts ahh logic instead of mapping an acronym list is because of STUPID SVELTE SCOPES
                the styles for <b> elements just. don't apply for some gosh fucking darn reason
            -->

            {#key currentIndex}
                {#if currentIndex === 1}
                    <h1><b>O</b>nward <b>T</b>oward the <b>C</b>osmos</h1>
                {:else if currentIndex === 2}
                    <h1><b>O</b>mnipresent <b>T</b>ime<b>c</b>hasers</h1>
                {:else if currentIndex === 3}
                    <h1>
                        <b>O</b>verly <b>T</b>axed
                        <b>C</b>onlangers
                    </h1>
                {:else if currentIndex === 4}
                    <h1>
                        <b>O</b>nly <b>T</b>ired
                        <b>C</b>baers
                    </h1>
                {/if}
            {/key}
        </div>

        <p>
            <b>OTC is a group of people surrounding solva J and solva F's online relationships.</b>
            at OTC, we are one, we are together, and we are convergent.
        </p>
    </div>

    <div class="right">
        <img src="/assets/otc.png" alt="OTC" />
    </div>
</section>

<style>
    @keyframes appear {
        from {
            opacity: 0;
            transform: translateY(10px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    #intro {
        color: black;

        background: linear-gradient(45deg, #edd100, #9e8d06);

        display: flex;
        flex-direction: row;

        align-items: flex-start;
        justify-content: space-between;

        padding: 10% 10%;
        gap: 10%;
    }

    #intro b {
        color: black;
    }

    #intro .left {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 0.5em;
    }

    #intro .left .acronym h1 {
        color: rgba(0, 0, 0, 0.5);
        grid-area: 1 / 1;
        animation: appear 300ms ease both;
    }

    #intro .right img {
        width: 10em;
        height: 10em;

        transform: rotate(5deg);
        transition: 200ms ease;
        user-select: none;
    }

    #intro .right img:hover {
        transform: rotate(0deg) scale(1.1);
        cursor: pointer;
    }

    .acronym {
        display: grid;
    }

    @media (max-width: 768px) {
        #intro .right {
            display: none;
        }
    }
</style>
