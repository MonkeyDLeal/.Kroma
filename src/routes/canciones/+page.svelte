
<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { PageProps } from "./$types";
  import TrackItems from "#lib/components/TrackItems.svelte";
  import { reproducirCola } from "#lib/stores/player.svelte.ts";

  const propCanciones: PageProps = $props();
</script>

<section class="py-6 px-4 md:py-5 md:px-8 min-w-0">

  <!-- Título y botón -->

  <div class="flex flex-col items-start gap-4
              md:flex-row md:justify-between md:items-end
              md:pr-12 pb-6 md:pb-14">

    <div>

      <h1 class="text-[28px] md:text-5xl font-extrabold leading-tight">

        Catálogo de <br class="hidden md:block" /> canciones

      </h1>

    </div>

    <div>

      <button
    type="button"
    onclick={() => reproducirCola(propCanciones.data.tracklist)}
    class="flex items-center gap-2 bg-accent text-on-accent
           px-5 py-2.5 md:px-6 md:py-3
           rounded-full text-sm md:text-base"
>

    <Icon icon="boxicons:play" class="text-xl" />

    Reproducir todo

</button>

    </div>

  </div>


  <!-- Encabezados de la tabla -->

  <div class="hidden lg:grid
              grid-cols-[24px_56px_minmax(0,2fr)_minmax(0,1.5fr)_80px]
              items-center gap-5 px-4 pb-2 mb-4
              border-b border-gray-700 text-secondary-text">

    <span>#</span>

    <span></span>

    <span>Título</span>

    <span>Álbum</span>

    <span class="text-right">Duración</span>

  </div>


  <!-- Listado de canciones -->

  <div class="flex flex-col gap-2 lg:gap-0 min-w-0">

    {#each propCanciones.data.tracklist as songs, index}

      <TrackItems
    {...songs}
    numero={index + 1}
    cola={propCanciones.data.tracklist}
/>

    {/each}

  </div>

</section>
