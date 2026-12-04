<svelte:head>
    <title>Crucifixions | OTC</title>
</svelte:head>

<section>
    <div class="block header">
        <div class="cross">𐠒</div>

        <h1>Crucifixions</h1>
    </div>

    <div class="block intro">
        <hr />

        <h2>what are crucifixions?</h2>

        <p>
            <b>
                here at OTC, we have a tradition of "crucifying" members who have wronged us. we
                create various media based off of their wrongdoings.
            </b>
            we like to call these members <b>"crucifions"</b>, and the media we create on them
            <b>"crucimedia"</b>.
        </p>

        <hr />
    </div>

    <div class="block warning">
        <h2 class="highlighted">
            - as a reminder, <b>"CRUCIFIXION" IS JUST A <i>METAPHOR</i>.</b> -
        </h2>

        <p>
            <b>these are actual people.</b> by "crucifying" we only mean that we'll start creating
            crucimedia based off of them, <b>and <i>not</i> harming them in real life.</b>
            refer to
            <a href="/rules#2-3a">rule 2-3a</a> for more information.
        </p>
    </div>

    <div class="block list">
        <hr />

        <h1>list of all crucifions and crucimedia</h1>

        <ul>
            <li>
                <b>cosecants</b> | p(C', S', X') - <a href="/crucifixions/cosecants">link</a>
            </li>
            <li>
                <b>others</b> - <a href="/crucifixions/others">link</a>
            </li>
        </ul>

        <hr />
    </div>
</section>

<style>
    section {
        color: rgb(255, 235, 235);

        background: radial-gradient(circle at 20% 40%, rgba(255, 0, 0, 0.2), transparent 50%),
            radial-gradient(circle at 80% 100%, rgba(255, 0, 0, 0.1), transparent 50%),
            rgb(11, 0, 0);

        display: flex;
        flex-direction: column;
        align-items: center;

        gap: 2em;

        padding: 4em 0;
    }

    b {
        color: rgb(255, 150, 150);
    }

    h1,
    h2 {
        color: rgb(255, 50, 50);
    }

    .highlighted {
        color: rgb(255, 230, 230);
        text-shadow: 0 0 10px red;
    }

    .block {
        display: flex;
        flex-direction: column;
        align-items: stretch;

        gap: 1.5em;

        text-align: center;
        width: 100%;

        padding: 0 15%;
    }

    .header h1 {
        letter-spacing: 0.1em;
    }

    .header .cross {
        display: inline-block;
        font-size: 7.5em;
        transform-origin: center;

        color: rgb(255, 235, 235);
        text-shadow:
            0 0 15px red,
            0 0 35px red,
            0 0 75px rgba(255, 0, 0, 0.7);

        user-select: none;
        animation: cross 8s infinite;
    }

    .intro,
    .list {
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
    }

    .warning {
        text-align: left;
    }

    @keyframes cross {
        0%,
        18%,
        20%,
        42%,
        44%,
        72%,
        100% {
            transform: rotate(0deg) scale(1);
            color: rgb(255, 235, 235);
            opacity: 1;
            text-shadow:
                0 0 15px red,
                0 0 35px red,
                0 0 75px rgb(255 0 0 / 70%);
        }

        19% {
            transform: rotate(2deg) scale(1.01);
        }

        20.1% {
            transform: rotate(-4deg) scale(0.98);
            color: red;
            opacity: 0.65;
            text-shadow:
                0 0 5px red,
                0 0 20px red;
        }

        21% {
            transform: rotate(1deg) scale(1.02);
            color: rgb(255, 235, 235);
            opacity: 1;
        }

        43% {
            transform: rotate(-1deg) scale(1);
        }

        44.1% {
            transform: rotate(3deg) scale(0.97);
            color: red;
            opacity: 0.8;
            text-shadow:
                0 0 10px red,
                0 0 50px red,
                0 0 100px red;
        }

        45% {
            transform: rotate(0deg) scale(1);
            color: rgb(255, 235, 235);
            opacity: 1;
        }

        72.1% {
            transform: rotate(1deg);
        }

        74% {
            transform: rotate(-2deg) scale(1.015);
            text-shadow:
                0 0 25px red,
                0 0 70px red,
                0 0 120px red;
        }

        76% {
            transform: rotate(0deg) scale(1);
        }
    }

    p {
        letter-spacing: 0.05em;
        font-size: 0.8em;
    }

    hr {
        width: 20em;
        height: 0.05em;

        outline: none;
        border: none;
        background: rgba(255, 202, 202, 0.5);
        align-self: center;
    }
</style>
