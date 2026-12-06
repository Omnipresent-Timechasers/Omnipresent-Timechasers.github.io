<script lang="ts">
    let weekday = new Date().getDay();

    let diff = (6 - weekday + 7) % 7 || 7;

    let OTC3 = diff + 7;

    let OTC2 = 128;
</script>

<section>
    <p>
        <b>This is based off of your timezone.</b>
    </p>

    <h1>OTC 3</h1>

    <p>If you joined the server today, you would have to wait:</p>

    <h2>{OTC3} days</h2>

    <p>to gain OTC 3 application permissions.</p>

    <h1>OTC 2</h1>

    <p>If you joined OTC 3 today, you would have to be active for:</p>

    <h2>{OTC2} days</h2>

    <p>to gain OTC 2 application permissions.</p>
</section>

<style>
    section {
        text-align: center;
    }
</style>
