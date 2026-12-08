
<script lang="ts">
    import CardAlbumes from "#lib/components/cardAlbumes.svelte";
    import type { PageProps } from "./$types";

    const albumes: PageProps = $props();
</script>

<section class="py-6 px-4 md:py-5 md:px-8 min-w-0">

    <!-- Título -->

    <div class="pb-6 md:pb-10">

        <h1 class="text-[32px] md:text-5xl xl:text-7xl font-extrabold">
            Álbumes
        </h1>

    </div>

    <!-- Tarjetas de álbumes -->

    <div class="grid grid-cols-2 gap-4
                md:flex md:flex-wrap md:gap-8 xl:gap-12">

        {#each albumes.data.albumes as albumCard}

            <div class="w-full min-w-0 p-1 md:p-0 md:w-40 xl:w-48">

                <CardAlbumes {...albumCard} />

            </div>

        {/each}

    </div>

</section>
