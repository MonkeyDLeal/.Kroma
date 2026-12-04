<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/kroma-isotipo.svg";
  import Sidebar from "#lib/components/Sidebar.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<section class="flex">
  <div>
    <Sidebar />
  </div>

  <div>
    {@render children()}
  </div>
</section>
