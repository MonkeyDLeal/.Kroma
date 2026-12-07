<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/kroma-isotipo.svg";
  import Sidebar from "#lib/components/Sidebar.svelte";
  import type { LayoutProps } from "./$types";
  import MusicPlayer from "#lib/components/musicPlayer.svelte";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<section class="flex flex-col">
  <div class="flex">
    <div>
      <Sidebar />
    </div>

    <div class="flex flex-col py-2 w-full flex-1 min-w-0">
      
      <div class="flex justify-between items-center border-b-gray-700 border-b pb-2 px-5">
        <div>
          <h1>Inicio</h1>
        </div>

        <div
          class="flex items-center border pl-4 gap-2 py-0.5 bg-white border-gray-500/30 h-full rounded-full overflow-hidden max-w-md w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="#6B7280"
          >
            <path
              d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"
            />
          </svg>
          <input
            type="text"
            class="w-full h-full outline-none text-sm text-gray-500"
          />
          <button
            type="submit"
            class="bg-accent w-32 h-9 rounded-full text-sm text-on-accent font-semibold mr-1">Buscar</button>
        </div>
      </div>

      <div class="pb-52">
        {@render children()}
      </div>
    </div>
  </div>
</section>

<section class="fixed left-0 bottom-0 bg-outline border-t border-t-gray-700 z-10 py-5 px-5 w-full">
    <MusicPlayer />
</section>
