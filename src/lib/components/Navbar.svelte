<script lang="ts">
    function navigateTo(path: string) {
        window.location.assign(path);
    }
</script>

<svelte:head>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
    <link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap" rel="stylesheet">
</svelte:head>

<div>
    <center>
        <fieldset>
            <i class="text-5xl navbar-wordmark mt-2">leftist.cafe</i>
            <div class="mt-2">
                <ul class="inline-flex gap-1">
                    <li><button onclick={() => navigateTo("/")}>Home</button></li>
                    <li><button onclick={() => navigateTo("/blog")}>Blog</button></li>
                    <li><button disabled>Projects</button></li>
                </ul>
            </div>
        </fieldset>
    </center>
</div>

<style>
    .navbar-wordmark {
        font-family: "Pinyon Script", cursive;
    }
</style>