<script lang="ts">
    import { onMount } from 'svelte';

    let fts: HTMLCanvasElement;
    let container: HTMLElement;

    function choice<T>(list: T[]): T {
        return list[Math.floor(Math.random() * list.length)];
    }

    onMount(() => {
        const ctx = fts.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let frame = 0;
        let lastTime = 0;

        const STAR_COUNT = 60;

        type Star = {
            x: number;
            y: number;
            radius: number;
            alpha: number;
            speed: number;
            color: string;
        };

        let stars: Star[] = [];

        function resize() {
            const rect = container.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;

            width = rect.width;
            height = rect.height;

            fts.width = Math.round(width * dpr);
            fts.height = Math.round(height * dpr);
            ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

            stars = Array.from({ length: STAR_COUNT }, () => {
                let seed = Math.random();
                let radius = seed * 1.5 + 1;

                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius,
                    alpha: seed,
                    speed: radius ** 6 / 32,
                    color: choice([
                        '#ffffff',
                        '#fff5e6',
                        '#ffe9cc',
                        '#ffe3d6',
                        '#ffe0e8',
                        '#ffdff5',
                        '#eee0ff',
                        '#e3e5ff',
                        '#dceaff',
                        '#d9f0ff',
                        '#d9fffa',
                        '#e4ffdf',
                        '#ffffd9',
                        '#f5e6d9',
                        '#e8e8f5',
                    ]),
                };
            });
        }

        function moveAtAngle(
            angle: number,
            x: number,
            y: number,
            distance: number
        ): { x: number; y: number } {
            const radians = (angle * Math.PI) / 180;

            return {
                x: x + Math.cos(radians) * distance,
                y: y + Math.sin(radians) * distance,
            };
        }

        function animate(time: number) {
            frame = requestAnimationFrame(animate);

            if (!ctx) return;

            const dt = Math.min((time - (lastTime || time)) / 1000, 0.05);
            lastTime = time;

            ctx.clearRect(0, 0, width, height);

            for (const star of stars) {
                const SPEED_MULTIPLIER = 60;

                const distance = star.speed * SPEED_MULTIPLIER * dt;

                const position = moveAtAngle(30, star.x, star.y, distance);

                star.x = position.x;
                star.y = position.y;

                if (star.x > width) star.x -= width;
                if (star.y > height) star.y -= height;

                ctx.globalAlpha = star.alpha;
                ctx.fillStyle = star.color;

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.globalAlpha = 1;
        }

        const observer = new ResizeObserver(resize);
        observer.observe(container);
        resize();

        frame = requestAnimationFrame(animate);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    });
</script>

<section>
    <h1>strata</h1>

    <p>
        <b>OTC is divided into multiple "strata"; each one being more dominant than another.</b> each
        stratum is assigned a unique name, color, symbol, and a meaning.
    </p>

    <p>strata names are usually capitalized.</p>
</section>

<section id="strata">
    <div class="strata">
        <div class="stratum convergence" id="1">
            <div class="stratum-icon" bind:this={container}>
                <canvas class="fixations-toward-the-stars" bind:this={fts}></canvas>
                <span>&omega;</span>
            </div>
            <div class="stratum-description">
                <h1>
                    <span class="dim">&omega;</span>
                    <b class="stratum-convergence">Convergence</b> (OTC 1)
                    <span class="dim">&omega;</span>
                </h1>

                <p>
                    <b>Convergence is the highest tier of the OTC strata system.</b><br />
                    while it is, by technicality, the highest level of OTC, in practice
                    <i>it is intended to be nothing more than an honorary status.</i> the name, in addition
                    to being the "C" of OTC, represents the use of the role as a marker for the two founders,
                    pJ and pA, with everything "converging" on the two the further back you go in the
                    OTC timeline.
                </p>

                <p>
                    color: <b>#84d4c1</b><br />
                    symbol: <b>&omega;</b> (omega)
                </p>
            </div>
        </div>
        <div class="stratum trailblazers" id="2">
            <div class="stratum-icon"><span>&tau;</span></div>
            <div class="stratum-description">
                <h1>
                    <span class="dim">&tau;</span>
                    <b class="stratum-trailblazers">Trailblazers</b> (OTC 2)
                    <span class="dim">&tau;</span>
                </h1>

                <p>
                    <b
                        >Trailblazers are the second highest tier and de facto the highest position
                        on the OTC ladder.</b
                    ><br />
                    this is usually given to members who have supported OTC 1 in various ways during
                    their early years, and is further extended to those who have contributed significantly
                    to OTC. the Trailblazers' purpose, as the name suggests, is to be the main creative
                    engine behind OTC, finding new angles to create projects and to shatter their own
                    perceptions of what they can do.
                </p>

                <p>
                    color: <b>#557ae0</b><br />
                    symbol: <b>&tau;</b> (tau)
                </p>
            </div>
        </div>
        <div class="stratum outskirts" id="3">
            <div class="stratum-icon"><span>&beta;</span></div>
            <div class="stratum-description">
                <h1>
                    <span class="dim">&beta;</span>
                    <b class="stratum-outskirts">Outskirts</b> (OTC 3)
                    <span class="dim">&beta;</span>
                </h1>

                <p>
                    <b>Outskirts is the third highest tier and the first proper stratum of OTC.</b> this
                    is given to all new members and is intended to serve as a stepping stone to OTC 2.
                    this is intended to be the largest group of members, although in practice it may
                    differ.
                </p>

                <p>
                    color: <b>#ffa9cc</b><br />
                    symbol: <b>&beta;</b> (beta)
                </p>
            </div>
        </div>
        <div class="stratum wanderers" id="4">
            <div class="stratum-icon"><span>&epsilon;</span></div>
            <div class="stratum-description">
                <h1>
                    <span class="dim">&epsilon;</span>
                    <b class="stratum-wanderers">Wanderers</b> (OTC 4)
                    <span class="dim">&epsilon;</span>
                </h1>

                <p>
                    <b>
                        non-OTC members who remain in the server are also technically within a
                        stratum of their own,
                    </b>
                    as they are neither in OTC nor fully out of it.
                    <i>this is not a formal part of the hierarchy,</i> but may used when appropriate.
                </p>

                <p>
                    color: <b>#ffd66f</b><br />
                    symbol: <b>&epsilon;</b> (epsilon)
                </p>
            </div>
        </div>
    </div>
</section>

<section>
    <h1>FAQ</h1>

    <h2>How can I be promoted into a higher stratum?</h2>

    <p>
        <b>Refer to the <a href="/requirements">requirements</a> page.</b>
    </p>
</section>

<style>
    #strata {
        background:
            linear-gradient(to bottom, #84d4c120, transparent 800px),
            linear-gradient(to top, #ffd66f20, transparent 800px),
            radial-gradient(at 50% 40%, #557ae040, transparent 800px) #111;
    }

    .strata {
        display: flex;
        flex-direction: column;
        align-items: stretch;

        gap: 2em;
        margin: 5em 0;
        width: 100%;
    }

    .strata .stratum {
        display: flex;
        flex-direction: row;
        align-items: flex-start;

        gap: 4em;
        padding: 1em;
    }

    .strata .stratum .stratum-description {
        display: flex;
        flex-direction: column;
        align-items: stretch;

        border: 1px solid rgba(255, 255, 255, 0.4);
        box-shadow: 0 10px 50px black;
        backdrop-filter: blur(4px);
        background: rgba(0, 0, 0, 0.5);

        gap: 1em;
        padding: 1em;
    }

    .strata .stratum .stratum-icon {
        display: flex;
        align-items: center;
        justify-content: center;

        font-size: 5em;
        border: 5px solid rgba(255, 255, 255, 0.5);
        border-radius: 2147483647px;
        padding: 1em;
        width: 100px;
        height: 100px;
        user-select: none;

        cursor: pointer;
        transition: 0.5s ease;
    }

    .strata .stratum.convergence .stratum-icon {
        color: #e1fff8;
        text-shadow: 0 0 20px #84d4c1;
        border-color: #84d4c1;
        box-shadow:
            0 0 40px #008666,
            inset 0 0 40px #008666;

        background: #000a08;

        position: relative;
        isolation: isolate;
        overflow: hidden;
    }

    .strata .stratum.convergence .stratum-icon:hover {
        text-shadow: none;

        box-shadow: 0 0 100px #84d4c175;

        background: repeating-linear-gradient(
            90deg in oklch,
            #84d4c1 0%,
            #557ae0 50%,
            #ffa9cc 100%
        );

        color: transparent;
        -webkit-text-fill-color: transparent;

        background-clip: text;
        -webkit-background-clip: text;
    }

    .stratum-icon .fixations-toward-the-stars {
        position: absolute;
        inset: 0;
        z-index: -1;
        width: 100%;
        height: 100%;
        pointer-events: none;
        opacity: 0;
        transition: opacity 250ms ease;
    }

    .stratum-icon:hover .fixations-toward-the-stars {
        opacity: 1;
    }

    .strata .stratum.trailblazers .stratum-icon {
        color: #afc4ff;
        text-shadow: 0 0 20px #557ae0;
        border-color: #557ae0;
        box-shadow:
            0 0 40px #032fa9,
            inset 0 0 40px #032fa9;

        background: #000617;
    }

    .strata .stratum.trailblazers .stratum-icon:hover {
        transform: rotate(360deg) scale(1.1);

        background: #2e52b5;
        text-shadow: 0 0 20px black;
    }

    .strata .stratum.outskirts .stratum-icon {
        color: #fff0f6;
        text-shadow: 0 0 20px #ffa9cc;
        border-color: #ffa9cc;
        box-shadow:
            0 0 40px #d2608e,
            inset 0 0 40px #d2608e;

        background: #100006;
    }

    .strata .stratum.outskirts .stratum-icon:hover {
        box-shadow:
            0 0 40px #fb478f,
            inset 0 0 80px #fb478f;
        text-shadow: 0 0 20px black;

        transform: rotate(10deg);

        background: #f595bb;
    }

    .strata .stratum.wanderers .stratum-icon {
        color: #fff6de;
        text-shadow: 0 0 20px #ffd66f;
        border-color: #ffd66f;
        box-shadow:
            0 0 40px #ffcf5475,
            inset 0 0 40px #ffcf5475;

        background: #161000;
    }

    .strata .stratum.wanderers .stratum-icon:hover {
        transform: rotate(-10deg);
        background: #ffd66f;
        color: black;
        text-shadow: 0 0 20px black;
    }

    .strata .stratum .stratum-description h1 .dim {
        font-size: 0.8em;

        text-shadow: 0 5px 5px black;
    }

    .strata .stratum .stratum-description h1 b {
        letter-spacing: 0.1em;
        text-shadow: 0 0 20px oklch(from currentColor calc(l * 0.7) calc(c * 2) calc(h + 10));

        transition: letter-spacing 2s ease;
        cursor: pointer;
    }

    .strata .stratum .stratum-description h1 b:hover {
        letter-spacing: 0.2em;
        transition: letter-spacing 0.5s ease;
    }

    @media (max-width: 1024px) {
        .strata .stratum .stratum-icon {
            display: none;
        }
    }
</style>
