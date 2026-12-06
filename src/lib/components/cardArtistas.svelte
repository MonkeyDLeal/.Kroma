<script lang="ts">
    import type { Artist } from "#lib/types/artists.ts";
    const propCanciones: Artist = $props()

</script>

<div>
    <div>
        <img src="{propCanciones.artist.image}" alt="">
        <p>{propCanciones.artist.name}</p>
    </div>
</div>