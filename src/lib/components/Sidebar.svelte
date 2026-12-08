
<script>
    import Icon from "@iconify/svelte";
    import Logo from "../assets/logotipo-kroma.png";
    import { page } from "$app/state";

    const enlaces = [
        { nombre: "Inicio", ruta: "/", icono: "tabler:home" },
        { nombre: "Explorar", ruta: "/explorar", icono: "tabler:compass" },
        { nombre: "Canciones", ruta: "/canciones", icono: "tabler:music" },
        { nombre: "Artistas", ruta: "/artistas", icono: "tabler:users" },
        { nombre: "Álbumes", ruta: "/albumes", icono: "tabler:disc" }
    ];
</script>

<!-- Sidebar de escritorio -->

<aside class="hidden md:flex flex-col w-20 xl:w-64 h-full shrink-0 border-r border-gray-700 px-3 xl:px-5 py-5">

    <div class="flex justify-center">
        <a href="/">
            <img
                src={Logo}
                alt="KROMA"
                class="hidden xl:block h-14 w-full object-contain"
            />
        </a>

        <div class="xl:hidden bg-primary rounded-xl p-3">
            <Icon icon="tabler:wave-sine" class="text-accent text-2xl" />
        </div>

    </div>

    <nav class="pt-7">

        <ul class="flex flex-col gap-1 font-semibold">

            {#each enlaces as enlace}

                <li>
                    <a
                        href={enlace.ruta}
                        class="flex items-center justify-center xl:justify-start gap-2 p-3 rounded-lg hover:bg-primary hover:text-white transition-colors
                        {page.url.pathname === enlace.ruta
                            ? 'bg-primary text-white'
                            : 'text-secondary-text'}"
                    >

                        <Icon icon={enlace.icono} class="text-xl shrink-0" />

                        <span class="hidden xl:block">
                            {enlace.nombre}
                        </span>

                    </a>
                </li>

            {/each}

        </ul>

    </nav>

</aside>


<!-- Navegación inferior móvil -->

<nav class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-outline h-16 px-2">

    <ul class="grid grid-cols-5 h-full items-center">

        {#each enlaces as enlace}

            <li>
                <a
                    href={enlace.ruta}
                    class="flex flex-col items-center gap-1 py-2
                    {page.url.pathname === enlace.ruta
                        ? 'text-accent'
                        : 'text-secondary-text'}"
                >

                    <Icon icon={enlace.icono} class="text-xl" />

                    <span class="text-[11px]">
                        {enlace.nombre}
                    </span>

                </a>
            </li>

        {/each}

    </ul>

</nav>
