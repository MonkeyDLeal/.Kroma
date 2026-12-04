<script>
    import Icon from "@iconify/svelte";
    import Logo from "../assets/logotipo-kroma.png"

</script>

<div class="flex px-5 ">
    <div class="border-r-gray-700 border-r h-screen pr-3 py-5">
        <div>
          <img src="{Logo}" alt="" class="h-14">
        </div>
        <div class="pt-7">
            <ul class="text-gray-400 flex flex-col font-semibold">
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-3 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="ant-design:home-outlined" />Inicio</li></a>
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="ix:navigation-filled" />Explorar</li></a>
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="coolicons:music-notes-double" />Canciones</li></a>
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="coolicons:users" />Artistas</li></a>
                <a href="/" class="group rounded-2xl"><li class="group-hover:text-white flex items-center text-lg hover:bg-primary w-full h-full gap-1 py-2 pl-1 rounded-lg hover:border-l-accent hover:border-l-4"><Icon icon="icon-park-outline:record-disc" />Álbumes</li></a>
            </ul>
        </div>
    </div>
    <div class="flex px-5 py-5">
        <div>
            <h1>Inicio</h1>
        </div>
    </div>

</div>