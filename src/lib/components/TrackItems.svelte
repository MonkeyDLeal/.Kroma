<script lang="ts">
    import type { Track } from "#lib/types/tracks.ts";

    const propCanciones: Track & { numero: number } = $props()
</script>

<div class="grid grid-cols-[2fr_1.5fr_70px] items-center pb-5 px-2">


    <div class="flex items-center gap-5">
        {String(propCanciones.numero).padStart(2, "0")}
        <img src="{propCanciones.album.thumbnail}" alt="" class="h-14 object-cover">
        <div class="flex flex-col">
            <span class="text-white">{propCanciones.title}</span>
            <span class="text-secondary-text">{propCanciones.artist.name}</span>
        </div>
    </div>


    <div>
        <span>{propCanciones.album.title}</span>
    </div>

    <div>
        <span>3:42</span>
    </div>
</div>