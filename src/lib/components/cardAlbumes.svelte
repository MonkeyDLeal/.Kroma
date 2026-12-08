
<script lang="ts">
    import type { Album } from "#lib/types/albums.ts";

    const propAlbumes: Album = $props();
</script>

<a
    href={`/albumes/${propAlbumes.id}`}
    class="block w-full min-w-0"
    
>

    <div class="w-full min-w-0 flex flex-col">

        <img
            src={propAlbumes.image}
            alt={propAlbumes.title}
            class="w-full aspect-square object-cover rounded-xl md:rounded-2xl"
            loading="lazy"
            decoding="async"
        />

        <p class="font-semibold text-sm md:text-base pt-2 truncate">
            {propAlbumes.title}
        </p>

        <span class="text-xs md:text-sm text-secondary-text truncate">
            {propAlbumes.artist.name}
        </span>

    </div>

</a>
