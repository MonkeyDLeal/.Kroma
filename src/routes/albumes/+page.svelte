<script lang="ts">
  import CardAlbumes from "#lib/components/cardAlbumes.svelte";
  import type { PageProps } from "../$types";
  

    const albumes: PageProps = $props()
</script>

<section class="py-5 px-8">
    <div class="pb-10">
        <h1 class="text-7xl font-extrabold">Álbumes</h1>
    </div>

    <div class="flex flex-wrap gap-12">
        {#each albumes.data.albumes   as albumCard}
        
        <CardAlbumes
            {...albumCard}
        />
            
        {/each}    
    
    </div>
</section>