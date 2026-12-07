
<script lang="ts">
    import type { Album } from "#lib/types/albums.ts";

    const propAlbumes: Album = $props()
</script>

<div class="w-48 flex flex-col shrink-0">

    <img
        src={propAlbumes.image}
        alt={propAlbumes.title}
        class="w-full aspect-square object-cover rounded-2xl"
    >

    <p class="font-semibold pt-2 truncate">
        {propAlbumes.title}
    </p>

    <p class="text-secondary-text text-sm">
        {propAlbumes.artist.name}
    </p>

</div>