<script>
  import Icon from "@iconify/svelte";
  import favicon from "#lib/assets/kroma-isotipo.svg";
</script>

<div class="grid grid-cols-3 justify-between">
  <div class="flex items-center">
    <img src={favicon} alt="" class="size-12" />
    <div class="pl-2">
      <h3 class="">Nombre cancion</h3>
      <span class="text-secondary-text">Nombre artista</span>
    </div>
  </div>

  <div class="w-full flex flex-col justify-end items-center gap-3">
    <div class="grid grid-cols-5 gap-2 items-center">
      <Icon icon="bx:shuffle" class="text-xl" />
      <Icon icon="boxicons:skip-previous" class="text-3xl" />
      <Icon
        icon="boxicons:pause"
        class="text-3xl text-on-accent bg-accent rounded-full"
      />
      <Icon icon="boxicons:skip-next" class="text-3xl" />
      <Icon icon="boxicons:repeat-alt-filled" class="text-xl" />
    </div>

    <div class="w-full flex items-center gap-2">
        <div>1:24</div>
    <div class="w-full bg-accent rounded-full h-2">
      <div class="bg-brand h-2 rounded-full" style="width: 45%"></div>
    </div>
    <div>3:42</div>
    </div>
    
  </div>

  <div class="flex gap-2 items-center justify-end">
    <div>
      <Icon icon="boxicons:volume-full" class="text-2xl" />
    </div>
    <div class="w-48 bg-accent rounded-full h-2">
      <div class="bg-brand h-2 rounded-full" style="width: 45%"></div>
    </div>
  </div>
</div>
