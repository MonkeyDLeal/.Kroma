
<script lang="ts">
  import TrackItems from "#lib/components/TrackItems.svelte";
  import CardAlbumes from "#lib/components/cardAlbumes.svelte";
  import type { PageProps } from "./$types";
  import Icon from "@iconify/svelte";
  import { reproducirCola } from "#lib/stores/player.svelte.ts";

  const propArtista: PageProps = $props();
</script>

<!-- Información del artista -->

<section class="py-6 px-4 md:py-8 md:px-8">

  <div class="flex flex-col lg:flex-row items-start
              gap-5 lg:gap-10 bg-primary
              rounded-xl lg:rounded-3xl
              p-6 lg:py-5 lg:px-8">

    <!-- Fotografía -->

    <div class="w-44 max-w-full lg:w-64 xl:w-80 shrink-0">

      <img
        src={propArtista.data.artista.image}
        alt={propArtista.data.artista.name}
        class="w-full aspect-square object-cover
               rounded-xl lg:rounded-3xl"
      />

    </div>

    <!-- Nombre e información -->

    <div class="flex flex-col items-start justify-end
                gap-3 min-w-0 lg:self-stretch lg:px-8 lg:py-5">

      <p class="uppercase text-xs tracking-widest lg:text-base">

        Artista

      </p>

      <h1 class="text-[32px] lg:text-5xl font-extrabold break-words max-w-full">

        {propArtista.data.artista.name}

      </h1>

      <button
    type="button"
    onclick={() => reproducirCola(propArtista.data.cancionesArtista)}
    disabled={!propArtista.data.cancionesArtista.length}
    class="flex items-center gap-2 bg-accent text-on-accent
           px-6 py-3 rounded-full text-sm lg:text-base
           mt-1 cursor-pointer disabled:opacity-50"
>

    <Icon icon="boxicons:play" class="text-xl" />

    Reproducir

</button>

    </div>

  </div>

</section>


<!-- Canciones disponibles -->

<section class="py-4 px-4 md:py-8 md:px-8 min-w-0">

  <div class="pb-3 md:pb-5">

    <h4 class="text-2xl font-extrabold">
      Canciones disponibles
    </h4>

  </div>

  <div class="flex flex-col gap-2 lg:gap-0">

    {#each propArtista.data.cancionesArtista as cancionArtista, index}

      <TrackItems
    {...cancionArtista}
    numero={index + 1}
    contexto="artista"
    cola={propArtista.data.cancionesArtista}
/>
    {:else}

      <p class="text-sm text-secondary-text">
        No hay canciones disponibles.
      </p>

    {/each}

  </div>

</section>


<!-- Álbumes del artista -->

<section class="py-4 px-4 md:py-8 md:px-8 min-w-0">

  <div class="pb-3 md:pb-5">

    <h4 class="text-2xl font-extrabold">
      Álbumes
    </h4>

  </div>

  <div class="grid grid-cols-2 gap-4
              md:flex md:flex-wrap md:gap-10">

    {#each propArtista.data.albumesArtista as albumes}

      <div class="w-full min-w-0 p-1 md:p-0 md:w-40 xl:w-48">

        <CardAlbumes {...albumes} />

      </div>

    {:else}

      <p class="col-span-2 text-sm text-secondary-text">
        No hay álbumes disponibles.
      </p>

    {/each}

  </div>

</section>
