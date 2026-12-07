<script>
    import Icon from "@iconify/svelte";
    import Logo from "../assets/logotipo-kroma.png"

</script>

<div class="flex max-w-max h-full">
    <div class="border-r-gray-700 border-r h-full px-5 pr-5 py-5">
        <div class="max-w-full">
          <img src="{Logo}" alt="" class="h-14 w-full">
        </div>
        <div class="pt-7">
            <ul class="text-gray-400 flex flex-col font-semibold">
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-3 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="ant-design:home-outlined" />Inicio</li></a>
                <a href="/explorar" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="ix:navigation-filled" />Explorar</li></a>
                <a href="/canciones" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="coolicons:music-notes-double" />Canciones</li></a>
                <a href="/artistas" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="coolicons:users" />Artistas</li></a>
                <a href="/albumes" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="icon-park-outline:record-disc" />Álbumes</li></a>
            </ul>
        </div>
    </div>
</div>