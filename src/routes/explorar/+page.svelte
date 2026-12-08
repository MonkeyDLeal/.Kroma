
<script lang="ts">
    import type { PageProps } from "./$types";
    import TrackItems from "#lib/components/TrackItems.svelte";
    import CardArtistas from "#lib/components/cardArtistas.svelte";
    import CardAlbumes from "#lib/components/cardAlbumes.svelte";

    const propExplorar: PageProps = $props();
</script>

<div class="flex flex-col gap-8 md:gap-12 px-4 md:px-8 py-6 md:py-8 min-w-0">

    <!-- Encabezado de búsqueda -->

    <section class="flex flex-col gap-1">

        {#if propExplorar.data.busqueda.trim()}

            <p class="text-xs md:text-base text-secondary-text">
                Resultados de búsqueda
            </p>

            <h1 class="text-3xl md:text-5xl font-extrabold break-words">
                "{propExplorar.data.busqueda}"
            </h1>

        {:else}

            <h1 class="text-3xl md:text-5xl font-extrabold">
                Explorar
            </h1>

        {/if}

    </section>


    <!-- Canciones -->

    <section class="flex flex-col gap-3 md:gap-5">

        <h2 class="text-2xl md:text-3xl font-bold">
            Canciones
        </h2>

        <div class="flex flex-col">

            {#each propExplorar.data.cancionesEncontradas as canciones, index}

               <TrackItems
    {...canciones}
    numero={index + 1}
    cola={propExplorar.data.cancionesEncontradas}
/>

            {:else}

                <p class="text-sm text-secondary-text">
                    No encontramos canciones.
                </p>

            {/each}

        </div>

    </section>


    <!-- Artistas -->

    <section class="flex flex-col gap-3 md:gap-5">

        <h2 class="text-2xl md:text-3xl font-bold">
            Artistas
        </h2>

        <div class="grid grid-cols-2 md:flex md:flex-wrap gap-4 md:gap-10">

            {#each propExplorar.data.artistasEncontrados as artistas}

                <div class="min-w-0 md:w-40 xl:w-48">

                    <CardArtistas {...artistas} />

                </div>

            {:else}

                <p class="col-span-2 text-sm text-secondary-text">
                    No encontramos artistas.
                </p>

            {/each}

        </div>

    </section>


    <!-- Álbumes -->

    <section class="flex flex-col gap-3 md:gap-5">

        <h2 class="text-2xl md:text-3xl font-bold">
            Álbumes
        </h2>

        <div class="grid grid-cols-2 md:flex md:flex-wrap gap-4 md:gap-10">

            {#each propExplorar.data.albumesEncontrados as albumes}

                <div class="min-w-0 md:w-40 xl:w-48">

                    <CardAlbumes {...albumes} />

                    <p class="text-xs md:text-sm text-secondary-text truncate pt-1">
                        {albumes.artist.name}
                    </p>

                </div>

            {:else}

                <p class="col-span-2 text-sm text-secondary-text">
                    No encontramos álbumes.
                </p>

            {/each}

        </div>

    </section>

</div>
