
<script lang="ts">
    import { page } from "$app/state";
    import Icon from "@iconify/svelte";
    import favicon from "#lib/assets/kroma-isotipo.svg";
</script>

<svelte:head>

    <title>Error {page.status} | KROMA</title>

    <meta name="robots" content="noindex, follow" />

</svelte:head>

<section class="min-h-[65vh] flex flex-col
                justify-center items-center text-center
                px-6 py-12 gap-5">

    <img
        src={favicon}
        alt="KROMA"
        class="size-14"
    />

    <div class="text-7xl md:text-9xl
                font-extrabold text-primary">

        {page.status}

    </div>

    <h1 class="text-3xl md:text-5xl font-extrabold">

        {page.status === 404
            ? "Perdimos la frecuencia."
            : "Algo salió mal."}

    </h1>

    <p class="text-secondary-text max-w-md">

        {page.status === 404
            ? "La página que buscas no está disponible. Volvamos a encontrar tu sonido."
            : page.error?.message ?? "Intenta nuevamente."}

    </p>

    <div class="flex flex-wrap justify-center gap-4 mt-4">

        <a
            href="/"
            class="flex items-center gap-2
                   bg-accent text-on-accent
                   rounded-full px-6 py-3 font-semibold"
        >

            <Icon icon="tabler:home" />

            Volver al inicio

        </a>

        <a
            href="/explorar"
            class="flex items-center gap-2
                   bg-surface border border-outline
                   rounded-full px-6 py-3"
        >

            <Icon icon="tabler:compass" />

            Explorar música

        </a>

    </div>

</section>
