<script lang="ts">
    import { page } from '$app/state';

    type NavigationLink = {
        name: string;
        destination: string;
    };

    const links: NavigationLink[] = [
        {
            name: 'Home',
            destination: '/',
        },
        {
            name: 'About',
            destination: '/about',
        },
        {
            name: 'OTCyclopedia',
            destination: '/otcyclopedia',
        },
        {
            name: 'Crucifixions',
            destination: '/crucifixions',
        },
        {
            name: ':3cism',
            destination: '/:3cism',
        },
    ];

    function isCurrent(link: NavigationLink) {
        return link.destination === '/'
            ? page.url.pathname === '/'
            : page.url.pathname.startsWith(link.destination);
    }
</script>

<section id="logo">
    <img src="/assets/otc.png" alt="OTC" />
</section>

<section id="navigation">
    <nav>
        {#each links as link}
            <a href={link.destination} class:current={isCurrent(link)}>{link.name}</a>
        {/each}
    </nav>
</section>

<style>
    #logo {
        background: #ffe100;
        padding: 1em;

        align-items: center;
    }

    #logo img {
        width: min(4em, 20vw);
        height: min(4em, 20vw);
    }

    #navigation {
        padding: 0;
    }

    #navigation nav {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: nowrap;
        overflow-x: auto;
    }

    #navigation nav a {
        color: rgba(255, 255, 255, 0.5);
        padding: 0.75em 2em;
    }

    #navigation nav a:hover {
        text-decoration: none;
        color: rgb(255, 174, 0);
        text-shadow: 0 0 20px rgba(255, 175, 0);
    }

    #navigation nav a.current {
        position: relative;
        font-weight: 600;

        box-shadow: inset 0 -10px 20px rgba(255, 174, 0, 0.5);
        color: rgb(255, 174, 0);
        text-shadow: 0 0 20px rgba(255, 175, 0);
    }

    #navigation nav a.current::after {
        content: '';

        position: absolute;

        height: 5px;
        width: 100%;

        background: rgb(255, 213, 0);

        bottom: 0;
        left: 0;
    }

    #navigation nav a.current:hover {
        color: rgb(255, 211, 114);
    }
</style>
