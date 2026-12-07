<script lang="ts">
  import TrackItems from "#lib/components/TrackItems.svelte";
  import CardAlbumes from "#lib/components/cardAlbumes.svelte";
  import type { PageProps } from "./$types";
  import Icon from "@iconify/svelte";

  const propArtista: PageProps = $props();
</script>

<section class="py-8 px-8">
  <div class="flex py-5 px-8 gap-10 bg-primary rounded-3xl">
    <div class="pb-3">
      <img
        src={propArtista.data.artista.image}
        class="w-full h-80 object-cover rounded-3xl"
        alt={propArtista.data.artista.name}
      />
    </div>

    <div class="px-8 py-5 flex flex-col items-start justify-end">
      <p class="uppercase">Artista</p>

      <h1 class="text-5xl font-extrabold pb-3">
        {propArtista.data.artista.name}
      </h1>

      <button class="flex items-center bg-accent text-on-accent px-6 py-3 rounded-4xl"><Icon icon="boxicons:play" />Reproducir</button>
    </div>
  </div>
</section>

<section class="py-8 px-8">

    <div class="pb-5">
        <h4 class="text-2xl font-extrabold">
            Canciones disponibles
        </h4>
    </div>

    <div>
        {#each propArtista.data.cancionesArtista as cancionArtista, index}

            <TrackItems
                {...cancionArtista}
                numero={index + 1}
            />

        {:else}

            <p class="text-secondary-text">
                No hay canciones disponibles.
            </p>

        {/each}
    </div>

</section>

<section class="py-8 px-8">

    <div class="pb-5">
        <h4 class="text-2xl font-extrabold">
            Álbumes
        </h4>
    </div>

    <div class="flex gap-10 flex-wrap">

        {#each propArtista.data.albumesArtista as albumes}

            <CardAlbumes {...albumes} />

        {:else}

            <p class="text-secondary-text">
                No hay álbumes disponibles.
            </p>

        {/each}

    </div>

</section>
