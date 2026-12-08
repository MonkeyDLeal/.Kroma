
<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/kroma-isotipo.svg";
  import Sidebar from "#lib/components/Sidebar.svelte";
  import { page, navigating } from "$app/state";
  import type { LayoutProps } from "./$types";
  import MusicPlayer from "#lib/components/musicPlayer.svelte";
  import Icon from "@iconify/svelte";
import { cargarCatalogo } from "#lib/stores/player.svelte.ts";

  const titulos: Record<string, string> = {
    "/": "Inicio",
    "/explorar": "Explorar",
    "/canciones": "Canciones",
    "/artistas": "Artistas",
    "/albumes": "Álbumes"
};

let tituloPagina = $derived(
    titulos[page.url.pathname.split("/").slice(0, 2).join("/")] ?? "KROMA"
);

  let { children, data }: LayoutProps = $props();

$effect(() => {

    cargarCatalogo(data.tracklist);

});

</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#if navigating.to}

    <div
        role="status"
        aria-label="Cargando página"
        class="fixed top-0 left-0 w-full h-1
               z-[100] bg-outline overflow-hidden"
    >

        <div class="barra-carga h-full bg-accent"></div>

    </div>

{/if}

<section class="flex flex-col min-h-dvh">

  <div class="flex flex-1">

    <div class="shrink-0">
      <Sidebar />
    </div>

    <div class="flex flex-col flex-1 min-w-0">

      <!-- HEADER -->

      <header
        class="flex flex-col md:flex-row
               md:justify-between md:items-center
               gap-3 border-b border-gray-700
               px-4 md:px-5 py-3 bg-background"
      >

        <!-- Logo y título -->

        <div class="flex items-center justify-between">

          <a href="/" class="flex items-center gap-2 md:hidden">

            <img
              src={favicon}
              alt="KROMA"
              class="w-7 h-7"
            />

            <span class="font-syne text-xl font-extrabold">
              KROMA
            </span>

          </a>

          <h1 class="text-sm md:text-base text-secondary-text md:text-white">
            {tituloPagina}
          </h1>

        </div>

        <!-- Buscador -->

        <form
          action="/explorar"
          method="GET"
          class="flex items-center gap-3
                 w-full md:w-80 xl:w-md
                 bg-surface md:bg-white
                 border border-outline
                 rounded-full
                 px-3 py-2 md:p-1"
        >

          <Icon
            icon="tabler:search"
            class="text-secondary-text md:text-gray-500
                   text-xl shrink-0 md:ml-3"
          />

          <input
            type="search"
            name="q"
            placeholder="Descubre tu sonido..."
            aria-label="Buscar música"
            class="w-full min-w-0 bg-transparent
                   text-white md:text-black
                   text-sm md:text-base
                   placeholder:text-secondary-text
                   outline-none"
          />

          <button
            type="submit"
            class="hidden md:block shrink-0
                   bg-accent text-on-accent
                   px-6 py-2 rounded-full"
          >
            Buscar
          </button>

        </form>

      </header>

      <!-- CONTENIDO DE LAS PÁGINAS -->

      <div class="min-w-0 pb-52">

        {@render children()}

      </div>

    </div>

  </div>

</section>

<!-- REPRODUCTOR -->

<section
  class="fixed left-0 bottom-16 md:bottom-0
         bg-outline border-t border-gray-700
         z-40 py-3 px-4 md:py-5 md:px-5 w-full"
>

  <MusicPlayer />

</section>


