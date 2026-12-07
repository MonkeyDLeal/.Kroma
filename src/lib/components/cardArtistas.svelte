<script lang="ts">
  import type { Artist } from "#lib/types/artists.ts";

  const propArtistas: Artist = $props();
</script>

<a href="/artistas/{propArtistas.id}">
  <div class="w-48 shrink-0 flex flex-col">
    <img
      src={propArtistas.image}
      alt={propArtistas.name}
      class="w-full aspect-square object-cover rounded-2xl"
    />

    <p class="font-semibold pt-2 truncate">
      {propArtistas.name}
    </p>
  </div>
</a>
