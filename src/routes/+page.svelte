<script lang="ts">
  import type { PageProps } from './$types';
  import Icon from '@iconify/svelte';
  import Hero from '../lib/assets/anillo.png'
  import CardArtistas from '#lib/components/cardArtistas.svelte';

  const propCard: PageProps = $props() 

</script>


<section class="py-5 px-8 bg-primary mx-10 my-10 rounded-2xl">
  <div class="flex justify-center items-center ">
    <div class="flex flex-col gap-2">
    <span class="font-semibold text-xl">KROMA · CURADURÍA INDEPENDIENTE</span>
      <h1 class="text-7xl font-extrabold">Feel the frequency.</h1>
      <p class="text-lg">Música sin límites. Explora artistas independientes, <br> álbumes seleccionados y frecuencias que definen la <br> escena contemporánea.</p>
      <button class="flex gap-1 items-center bg-accent text-on-accent px-6 py-3 rounded-full font-semibold max-w-max text-lg">Explorar música <Icon icon="bi:arrow-right-short" class="text-2xl" /></button>
    </div>
    <div>
      <img src="{Hero}" alt="" class="w-md">
    </div>
  </div>
</section>

<section>
  {#each propCard.data.artistas as artistas}

  <CardArtistas
    {... artistas}
     />
    
  {/each}
</section>
