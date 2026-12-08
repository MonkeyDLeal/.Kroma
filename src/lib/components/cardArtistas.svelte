
<script lang="ts">
    import type { Artist } from "#lib/types/artists.ts";

    const propArtistas: Artist = $props();
</script>

<a
    href={`/artistas/${propArtistas.id}`}
    class="block w-full min-w-0"
>

    <div class="w-full min-w-0 flex flex-col">

        <img
            src={propArtistas.image}
            alt={propArtistas.name}
            class="w-full aspect-square object-cover rounded-xl md:rounded-2xl"
            loading="lazy"
            decoding="async"
        />

        <p class="font-semibold text-sm md:text-base pt-2 truncate">
            {propArtistas.name}
        </p>

    </div>

</a>
