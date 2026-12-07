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
      behavior: "smooth",
    });
  }
</script>

<section class="py-5 px-8 bg-primary mx-10 my-10 rounded-2xl">
  <div class="flex justify-center items-center">
    <div class="flex flex-col gap-2">
      <span class="font-semibold text-xl">KROMA · CURADURÍA INDEPENDIENTE</span>
      <h1 class="text-7xl font-extrabold">Feel the frequency.</h1>
      <p class="text-lg">
        Música sin límites. Explora artistas independientes, <br /> álbumes
        seleccionados y frecuencias que definen la <br /> escena contemporánea.
      </p>
      <button
        class="flex gap-1 items-center bg-accent text-on-accent px-6 py-3 rounded-full font-semibold max-w-max text-lg"
      >
        Explorar música <Icon icon="bi:arrow-right-short" class="text-2xl" />
      </button>
    </div>
    <div>
      <img src={Hero} alt="" class="w-md" />
    </div>
  </div>
</section>

<!--Artistas Card-->

<section class="flex flex-col py-5 px-8 pb-24 min-w-0">
  <div class="flex justify-between pb-3">
    <h3 class="text-3xl">Artistas destacados</h3>
    <div class="flex items-center gap-3">
      <button
        onclick={() => desplazar(contenedorArtistas, -1)}
        aria-label="Anterior"
        class="bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
      >
        <Icon icon="tabler:chevron-left" class="group-hover:text-on-accent" />
      </button>

      <button
        onclick={() => desplazar(contenedorArtistas, 1)}
        aria-label="Siguiente"
        class="bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
      >
        <Icon icon="tabler:chevron-right" class="group-hover:text-on-accent" />
      </button>

      <a href="/" class="text-sm text-secondary-text hover:text-white">
        Ver todos
      </a>
    </div>
  </div>

  <div
    bind:this={contenedorArtistas}
    class="flex gap-10 overflow-x-auto overflow-y-hidden scrollbar-hidden"
  >
    {#each propCard.data.artistas as artistas}
      <CardArtistas {...artistas} />
    {/each}
  </div>
</section>

<!--Albumes Card-->

<section class="flex flex-col py-5 px-8 pb-24 min-w-0">
  <div class="flex justify-between items-center pb-3">
    <h3 class="text-3xl">Descubre álbumes</h3>

    <div class="flex items-center gap-3">
      <button
        onclick={() => desplazar(contenedorAlbumes, -1)}
        aria-label="Anterior"
        class="bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
      >
        <Icon icon="tabler:chevron-left" class="group-hover:text-on-accent" />
      </button>

      <button
        onclick={() => desplazar(contenedorAlbumes, 1)}
        aria-label="Siguiente"
        class="bg-surface hover:bg-accent p-2 rounded-full transition-colors group"
      >
        <Icon icon="tabler:chevron-right" class="group-hover:text-on-accent" />
      </button>

      <a href="/" class="text-sm text-secondary-text hover:text-white">
        Ver todos
      </a>
    </div>
  </div>

  <div
    bind:this={contenedorAlbumes}
    class="flex gap-10 overflow-x-auto overflow-y-hidden scrollbar-hidden"
  >
    {#each propCard.data.albumes as albumes}
      <CardAlbumes {...albumes} />
    {/each}
  </div>
</section>

<section class="flex flex-col py-5 px-8 min-w-0">
  <div class="flex justify-between pb-3">
    <h3 class="text-3xl">Explorar canciones</h3>
    <div class="flex items-center gap-3">
      <a href="/" class="text-sm text-secondary-text hover:text-white">
        Ver todas
      </a>
    </div>
  </div>
  
  <div>
    {#each propCard.data.tracklist.slice(0, 4) as canciones, index}
     
      <TrackItems 
        {...canciones}
        numero={index + 1}
      />
    {/each}
  </div>
</section>
