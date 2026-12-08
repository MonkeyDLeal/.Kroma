
<script lang="ts">
    import type { PageProps } from "./$types";
    import Icon from "@iconify/svelte";
    import Hero from "../lib/assets/anillo.png";
    import CardArtistas from "#lib/components/cardArtistas.svelte";
    import CardAlbumes from "#lib/components/cardAlbumes.svelte";
    import TrackItems from "#lib/components/TrackItems.svelte";

    const propCard: PageProps = $props();

    let contenedorAlbumes: HTMLDivElement;
    let contenedorArtistas: HTMLDivElement;

    function desplazar(contenedor: HTMLDivElement, direccion: number) {
        contenedor.scrollBy({
            left: direccion * 232,
            behavior: "smooth"
        });
    }
</script>


<!-- HERO -->

<section class="bg-primary rounded-2xl mx-4 xl:mx-10 my-6 xl:my-10 p-6 xl:px-8 xl:py-5">

    <div class="flex justify-between items-center gap-6">

        <div class="flex flex-col gap-3 min-w-0">

            <span class="font-semibold text-xs md:text-base xl:text-xl">
                KROMA · CURADURÍA INDEPENDIENTE
            </span>

            <h1 class="text-3xl md:text-5xl xl:text-7xl font-extrabold">
                Feel the frequency.
            </h1>

            <p class="text-sm md:text-base xl:text-lg">
                Música sin límites. Explora artistas independientes,
                álbumes seleccionados y frecuencias que definen
                la escena contemporánea.
            </p>

            <a
                href="/explorar"
                class="flex gap-1 items-center bg-accent text-on-accent px-5 py-2.5 xl:px-6 xl:py-3 rounded-full font-semibold max-w-max text-sm xl:text-lg"
            >
                Explorar música
                <Icon icon="bi:arrow-right-short" class="text-2xl" />
            </a>

        </div>

        <div class="hidden lg:block shrink-0">

            <img
                src={Hero}
                alt=""
                class="w-48 xl:w-80 2xl:w-md"
            />

        </div>

    </div>

</section>


<!-- ARTISTAS -->

<section class="flex flex-col py-5 px-4 xl:px-8 md:pb-24 min-w-0">

    <div class="flex justify-between items-center gap-2 pb-4">

        <h3 class="text-2xl xl:text-3xl">
            Artistas destacados
        </h3>

        <div class="flex items-center gap-3 shrink-0">

            <button
                onclick={() => desplazar(contenedorArtistas, -1)}
                aria-label="Anterior"
                class="hidden md:flex bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
            >
                <Icon icon="tabler:chevron-left" class="group-hover:text-on-accent" />
            </button>

            <button
                onclick={() => desplazar(contenedorArtistas, 1)}
                aria-label="Siguiente"
                class="hidden md:flex bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
            >
                <Icon icon="tabler:chevron-right" class="group-hover:text-on-accent" />
            </button>

            <a href="/artistas" class="text-xs md:text-sm text-secondary-text hover:text-white">
                Ver todos
            </a>

        </div>

    </div>

    <div
        bind:this={contenedorArtistas}
        class="grid grid-cols-2 gap-4 md:flex md:gap-10 md:overflow-x-auto overflow-y-hidden scrollbar-hidden"
    >

        {#each propCard.data.artistas as artistas, index}

            <div class="min-w-0 md:w-48 md:shrink-0 {index >= 2 ? 'hidden md:block' : ''}">

                <CardArtistas {...artistas} />

            </div>

        {/each}

    </div>

</section>


<!-- ÁLBUMES -->

<section class="flex flex-col py-5 px-4 xl:px-8 md:pb-24 min-w-0">

    <div class="flex justify-between items-center gap-2 pb-4">

        <h3 class="text-2xl xl:text-3xl">
            Descubre álbumes
        </h3>

        <div class="flex items-center gap-3 shrink-0">

            <button
                onclick={() => desplazar(contenedorAlbumes, -1)}
                aria-label="Anterior"
                class="hidden md:flex bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
            >
                <Icon icon="tabler:chevron-left" class="group-hover:text-on-accent" />
            </button>

            <button
                onclick={() => desplazar(contenedorAlbumes, 1)}
                aria-label="Siguiente"
                class="hidden md:flex bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
            >
                <Icon icon="tabler:chevron-right" class="group-hover:text-on-accent" />
            </button>

            <a href="/albumes" class="text-xs md:text-sm text-secondary-text hover:text-white">
                Ver todos
            </a>

        </div>

    </div>

    <div
        bind:this={contenedorAlbumes}
        class="grid grid-cols-2 gap-4 md:flex md:gap-10 md:overflow-x-auto overflow-y-hidden scrollbar-hidden"
    >

        {#each propCard.data.albumes as albumes, index}

            <div class="min-w-0 md:w-48 md:shrink-0 {index >= 2 ? 'hidden md:block' : ''}">

                <CardAlbumes {...albumes} />

            </div>

        {/each}

    </div>

</section>


<!-- CANCIONES -->

<section class="flex flex-col py-5 px-4 xl:px-8 min-w-0">

    <div class="flex justify-between items-center gap-2 pb-4">

        <h3 class="text-2xl xl:text-3xl">
            Explorar canciones
        </h3>

        <a href="/canciones" class="text-xs md:text-sm text-secondary-text hover:text-white shrink-0">
            Ver todas
        </a>

    </div>

    <div>

        {#each propCard.data.tracklist.slice(0, 4) as canciones, index}

            <TrackItems
    {...canciones}
    numero={index + 1}
    cola={propCard.data.tracklist}
/>

        {/each}

    </div>

</section>
