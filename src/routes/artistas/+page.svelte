<script lang="ts">
  import CardArtistas from "#lib/components/cardArtistas.svelte";
  import type { PageProps } from "../$types";

    const propArtistas: PageProps = $props()

</script>

<section class="py-5 px-8">
    <div class="pb-10">
        <h1 class="text-7xl font-extrabold">Artistas</h1>
    </div>

    <div class="flex flex-wrap gap-12">
        {#each propArtistas.data.artistas as artistasCard}
        
        <CardArtistas
            {...artistasCard}
        />
            
        {/each}    
    
    </div>
</section>