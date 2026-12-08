
<script lang="ts">
  import TrackItems from "#lib/components/TrackItems.svelte";
  import type { PageProps } from "./$types";
  import Icon from "@iconify/svelte";
  import { reproducirCola } from "#lib/stores/player.svelte.ts";

  const propAlbum: PageProps = $props();
</script>

<!-- Información del álbum -->

<section class="py-6 px-4 lg:py-5 lg:px-8
                flex flex-col lg:flex-row
                items-start gap-5 lg:gap-7 min-w-0">

  <!-- Portada -->

  <div class="w-56 max-w-full lg:w-72
              self-center lg:self-start shrink-0">

    <img
      src={propAlbum.data.album.image}
      alt={propAlbum.data.album.title}
      class="w-full aspect-square object-cover
             rounded-xl lg:rounded-2xl"
    />

  </div>


  <!-- Información -->

  <div class="flex flex-col gap-3 justify-center
              w-full min-w-0 lg:self-stretch">

    <div>

      <span class="text-xs lg:text-sm uppercase
                   tracking-widest text-secondary-text">

        Álbum

      </span>

    </div>

    <div>

      <h1 class="text-[32px] lg:text-5xl
                 font-extrabold leading-tight break-words">

        {propAlbum.data.album.title}

      </h1>

    </div>


    <!-- Artista y cantidad de canciones -->

    <div class="flex flex-wrap gap-2 lg:gap-3 items-center">

      <img
        src={propAlbum.data.album.artist.thumbnail}
        alt={propAlbum.data.album.artist.name}
        class="size-6 lg:size-10 rounded-lg
               object-cover shrink-0"
      />

      <span class="font-bold text-sm lg:text-base">
        {propAlbum.data.album.artist.name}
      </span>

      <span class="text-secondary-text text-xs lg:text-base">
        · {propAlbum.data.cancionesAlbum.length} canciones
      </span>

    </div>


    <!-- Botones -->

    
<div class="flex flex-wrap gap-3 lg:gap-5 mt-2 w-full">

    <!-- Reproducir álbum -->

    <button
        type="button"
        onclick={() => reproducirCola(
            propAlbum.data.cancionesAlbum
        )}
        disabled={!propAlbum.data.cancionesAlbum.length}
        class="flex flex-1 lg:flex-none justify-center
               items-center gap-2 bg-accent text-on-accent
               px-4 lg:px-6 py-3 rounded-full
               font-semibold text-sm lg:text-base
               cursor-pointer disabled:opacity-50"
    >

        <Icon icon="boxicons:play" class="text-xl shrink-0" />

        Reproducir<span class="hidden lg:inline"> álbum</span>

    </button>


    <!-- Reproducir aleatoriamente -->

    <button
        type="button"
        onclick={() => reproducirCola(
            propAlbum.data.cancionesAlbum, true
        )}
        disabled={!propAlbum.data.cancionesAlbum.length}
        class="font-bold flex justify-center items-center
               gap-2 px-4 lg:px-6 py-3 rounded-full
               bg-surface lg:bg-outline border border-outline
               text-sm lg:text-base cursor-pointer
               disabled:opacity-50"
    >

        <Icon icon="bx:shuffle" class="text-lg shrink-0" />

        Aleatorio

    </button>

</div>


  </div>

</section>


<!-- Lista de canciones -->

<section class="border-t border-gray-700
                py-6 px-4 lg:pt-8 lg:px-8 min-w-0">

  <div class="pb-3 lg:pb-5">

    <h2 class="text-2xl font-extrabold">

      Lista de canciones

    </h2>

  </div>

  <div class="flex flex-col gap-2 lg:gap-0">

    {#each propAlbum.data.cancionesAlbum as canciones, index}

      <TrackItems
    {...canciones}
    numero={index + 1}
    contexto="album"
    cola={propAlbum.data.cancionesAlbum}
/>

    {:else}

      <p class="text-sm text-secondary-text">
        No hay canciones disponibles.
      </p>

    {/each}

  </div>

</section>
