<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { PageProps } from "../$types";
  import TrackItems from "#lib/components/TrackItems.svelte";


  const propCanciones: PageProps = $props();
</script>

<section class="py-5 px-8">
  <div class="flex justify-between items-end pr-12 pb-14">
    <div>
      <h1 class="text-5xl font-extrabold">Catálogo de <br />canciones</h1>
    </div>
    <div>
      <button
        class="flex items-center bg-accent text-on-accent px-6 py-3 rounded-4xl"
      >
        <Icon icon="boxicons:play" />Reproducir todo
      </button>
    </div>
  </div>

  <div>
    <div class="grid grid-cols-[24px_56px_minmax(0,2fr)_minmax(0,1.5fr)_80px] items-center gap-5 px-4 pb-2 mb-4 border-b border-gray-700 text-secondary-text">

    <span class="-ml-2">#</span>

    <span></span>

    <span class="-ml-3">Título</span>

    <span class="-ml-10">Álbum</span>

    <span class="text-right mr-7">Duración</span>

</div>


    {#each propCanciones.data.tracklist as songs, index}
      <TrackItems {...songs} numero={index + 1} />
    {/each}
  </div>
</section>
