
<script lang="ts">
    import type { Track } from "#lib/types/tracks.ts";
    import Icon from "@iconify/svelte";

    import {
        player,
        seleccionarCancion,
        guardarDuracion
    } from "#lib/stores/player.svelte.ts";

    import {
        obtenerDuracion,
        formatearTiempo
    } from "#lib/utils/audio.ts";


    // Propiedades del componente

    const propCanciones: Track & {
        numero: number;
        contexto?: "general" | "artista" | "album";
        cola?: Track[];
    } = $props();


    // Comprobar si es la canción actual

    let activa = $derived(
        player.cancionActual?.id === propCanciones.id
    );


    // Comprobar si está reproduciéndose

    let reproduciendo = $derived(
        activa && player.reproduciendo
    );


    // Comprobar si está cargando

    let cargando = $derived(
        activa && player.cargando
    );


    // Obtener duración de la canción

    let duracion = $derived(
        player.duraciones[propCanciones.id] ?? 0
    );


    // Consultar los metadatos del audio

    $effect(() => {

        const id = propCanciones.id;
        const url = propCanciones.audio;

        if (!player.duraciones[id] && url) {

            obtenerDuracion(url).then(segundos => {

                guardarDuracion(id, segundos);

            });

        }

    });


    // Seleccionar, reproducir o pausar canción

    function cambiarEstado() {

        seleccionarCancion(
            propCanciones,
            propCanciones.cola
        );

    }

</script>


<!-- Contenedor principal de la canción -->

<button
    type="button"
    onclick={cambiarEstado}
    aria-label={`${reproduciendo ? "Pausar" : "Reproducir"} ${propCanciones.title}`}
    class="group grid items-center gap-3 lg:gap-5
           py-2.5 lg:py-3 px-2 lg:px-4
           rounded-xl hover:bg-surface
           transition-colors duration-150
           w-full text-left cursor-pointer
           focus-visible:outline-none
           focus-visible:ring-1
           focus-visible:ring-inset
           focus-visible:ring-secondary-text/40
           lg:grid-cols-[24px_56px_minmax(0,2fr)_minmax(0,1.5fr)_80px_32px]
           {propCanciones.contexto === 'album'
                ? 'grid-cols-[24px_minmax(0,1fr)_32px]'
                : 'grid-cols-[44px_minmax(0,1fr)_32px]'}
           {activa ? 'bg-surface' : ''}"
>


    <!-- Numeración e indicador de reproducción -->

    <span
        class="text-center text-sm
               {propCanciones.contexto === 'album'
                    ? 'block'
                    : 'hidden lg:block'}"
    >

        {#if cargando}

            <Icon
                icon="tabler:loader-2"
                class="text-accent text-lg mx-auto animate-spin"
            />

        {:else if reproduciendo}

            <Icon
                icon="boxicons:volume-full"
                class="text-accent text-lg mx-auto"
            />

        {:else}

            <span
                class="lg:group-hover:hidden
                       {activa ? 'text-accent' : 'text-secondary-text'}"
            >

                {String(propCanciones.numero).padStart(2, "0")}

            </span>

            <Icon
                icon="boxicons:play"
                class="hidden lg:group-hover:block
                       text-xl mx-auto text-accent"
            />

        {/if}

    </span>


    <!-- Portada de la canción -->

    <img
        src={propCanciones.album.thumbnail}
        alt={propCanciones.album.title}
        loading="lazy"
        decoding="async"
        class="size-11 lg:size-14 object-cover
               rounded-sm shrink-0
               {propCanciones.contexto === 'album'
                    ? 'hidden lg:block'
                    : 'block'}"
    />


    <!-- Información de la canción -->

    <span class="flex flex-col min-w-0">


        <!-- Título de la canción -->

        <span
            class="text-sm lg:text-base font-semibold
                   truncate group-hover:text-accent
                   transition-colors
                   {activa ? 'text-accent' : 'text-white'}"
        >

            {propCanciones.title}

        </span>


        <!-- Información secundaria -->

        <span
            class="text-xs lg:text-base
                   text-secondary-text truncate"
        >


            <!-- Información móvil -->

            <span class="lg:hidden">

                {propCanciones.contexto === "artista"
                    ? propCanciones.album.title
                    : propCanciones.artist.name}

                · {duracion > 0
                    ? formatearTiempo(duracion)
                    : "--:--"}

            </span>


            <!-- Información escritorio -->

            <span class="hidden lg:inline">

                {propCanciones.artist.name}

            </span>

        </span>

    </span>


    <!-- Nombre del álbum -->

    <span
        class="hidden lg:block truncate
               text-secondary-text"
    >

        {propCanciones.album.title}

    </span>


    <!-- Duración en escritorio -->

    <span
        class="hidden lg:block text-right
               tabular-nums text-secondary-text"
    >

        {duracion > 0
            ? formatearTiempo(duracion)
            : "--:--"}

    </span>


    <!-- Indicador Play / Pause -->

    <span
        class="flex items-center justify-center
               size-8 rounded-full
               transition-all duration-150
               {activa
                    ? `bg-accent text-on-accent opacity-100`
                    : `text-secondary-text
                       lg:opacity-0
                       lg:group-hover:opacity-100
                       lg:group-focus-visible:opacity-100
                       group-hover:bg-accent
                       group-hover:text-on-accent`}"
    >

        {#if cargando}

            <Icon
                icon="tabler:loader-2"
                class="text-xl animate-spin"
            />

        {:else}

            <Icon
                icon={reproduciendo
                    ? "boxicons:pause"
                    : "boxicons:play"}
                class="text-xl"
            />

        {/if}

    </span>

</button>
