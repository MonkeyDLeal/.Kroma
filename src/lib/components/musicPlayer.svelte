
<script lang="ts">
  import Icon from "@iconify/svelte";
  import favicon from "#lib/assets/kroma-isotipo.svg";

  import {
    player,
    cambiarReproduccion,
    siguienteCancion,
    anteriorCancion,
    cambiarVolumen,
    cambiarAleatorio,
    cambiarRepeticion,
    guardarDuracion,
    registrarError
} from "#lib/stores/player.svelte.ts";


  // Elemento de audio

  let audio = $state<HTMLAudioElement>();


  // Tiempo de reproducción

  let tiempoActual = $state(0);
  let duracion = $state(0);


  // Porcentaje de progreso

  let progreso = $derived(
    duracion > 0
      ? (tiempoActual / duracion) * 100
      : 0
  );


  // Formatear el tiempo

  function formatearTiempo(segundos: number) {

    if (!Number.isFinite(segundos)) return "0:00";

    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = Math.floor(segundos % 60);

    return `${minutos}:${String(segundosRestantes).padStart(2, "0")}`;

  }


  // Sincronizar la canción con el audio

  $effect(() => {

    const cancion = player.cancionActual;
    const reproduciendo = player.reproduciendo;

    if (!audio || !cancion) return;

    const elemento = audio;

    if (elemento.getAttribute("src") !== cancion.audio) {

      elemento.src = cancion.audio;

      tiempoActual = 0;
      duracion = 0;

    }

    if (reproduciendo) {

      elemento.play().catch((error) => {

        if (
          error.name !== "AbortError" &&
          player.cancionActual?.id === cancion.id &&
          player.reproduciendo
        ) {

          console.error("Error al reproducir:", error);

          player.reproduciendo = false;

        }

      });

    } else {

      elemento.pause();

    }

  });


  // Sincronizar el volumen

  $effect(() => {

    if (audio) {

      audio.volume = player.volumen;

    }

  });


  // Sincronizar la repetición

  
$effect(() => {

    const cancion = player.cancionActual;
    const reproduciendo = player.reproduciendo;
    const reinicio = player.reinicio;

    if (!audio || !cancion) return;

    const elemento = audio;

    if (elemento.getAttribute("src") !== cancion.audio) {

        player.cargando = true;

        elemento.src = cancion.audio;

        tiempoActual = 0;
        duracion = 0;

    } else if (reinicio !== ultimoReinicio) {

        elemento.currentTime = 0;
        tiempoActual = 0;

    }

    ultimoReinicio = reinicio;

    if (reproduciendo) {

        elemento.play().catch(error => {

            if (
                error.name !== "AbortError" &&
                player.cancionActual?.id === cancion.id &&
                player.reinicio === reinicio &&
                player.reproduciendo
            ) {

                registrarError(
                    "No se pudo reproducir la canción."
                );

                console.error(error);

            }

        });

    } else {

        elemento.pause();
        player.cargando = false;

    }

});



  // Actualizar el tiempo actual

  function actualizarTiempo() {

    if (!audio) return;

    tiempoActual = audio.currentTime;

  }


  // Obtener la duración

  function obtenerDuracion() {

    if (!audio) return;

    duracion = Number.isFinite(audio.duration)
        ? audio.duration
        : 0;

    if (player.cancionActual) {

        guardarDuracion(
            player.cancionActual.id,
            duracion
        );

    }

}


  // Adelantar o retroceder la reproducción

  function cambiarTiempo(event: Event) {

    if (!audio || duracion <= 0) return;

    const input = event.currentTarget as HTMLInputElement;

    audio.currentTime = Number(input.value);

    tiempoActual = audio.currentTime;

  }


  // Modificar el volumen

  function ajustarVolumen(event: Event) {

    const input = event.currentTarget as HTMLInputElement;

    cambiarVolumen(Number(input.value));

  }


  // Silenciar o recuperar volumen

  function silenciar() {

    cambiarVolumen(player.volumen > 0 ? 0 : 0.65);

  }


  // Regresar al inicio o canción anterior

  function retroceder() {

    if (!audio) return;

    if (audio.currentTime > 3) {

      audio.currentTime = 0;

    } else {

      anteriorCancion();

    }

  }


  // Cuando termina la canción

  function finalizarCancion() {

    if (player.cola.length > 1) {

      siguienteCancion();

    } else {

      player.reproduciendo = false;

    }

  }


  // Manejar errores

  function errorAudio() {

    registrarError(
        "El audio no está disponible. Intenta con otra canción."
    );

}

  let ultimoReinicio = -1;
</script>

{#if player.error}

    <div
        role="alert"
        class="flex items-center justify-between gap-3
               bg-red-950/40 text-red-300
               rounded-lg px-4 py-2 mb-3 text-sm"
    >

        <div class="flex items-center gap-2">

            <Icon
                icon="tabler:alert-circle"
                class="text-xl shrink-0"
            />

            <span>{player.error}</span>

        </div>

        <button
            type="button"
            onclick={() => player.error = null}
            aria-label="Cerrar mensaje"
            class="cursor-pointer"
        >

            <Icon icon="tabler:x" />

        </button>

    </div>

{/if}

<!-- Elemento de audio -->

<audio
    bind:this={audio}
    preload="metadata"
    ontimeupdate={actualizarTiempo}
    onloadedmetadata={obtenerDuracion}
    ondurationchange={obtenerDuracion}
    onended={finalizarCancion}
    onerror={errorAudio}
    onwaiting={() => {
        player.cargando = player.reproduciendo;
    }}
    onplaying={() => {
        player.cargando = false;
    }}
    oncanplay={() => {
        player.cargando = false;
    }}
    onpause={() => {
        player.cargando = false;
    }}
></audio>


<!-- Reproductor -->

<div class="grid grid-cols-[minmax(0,1fr)_auto]
            md:grid-cols-3 items-center gap-x-3 gap-y-2">


  <!-- Información de la canción -->

  <div class="flex items-center min-w-0 md:row-span-2">

    <img
      src={player.cancionActual?.album.thumbnail ?? favicon}
      alt={player.cancionActual?.title ?? "KROMA"}
      class="size-10 md:size-12 shrink-0
             object-cover rounded-lg"
    />

    <div class="pl-2 min-w-0">

      <h3 class="text-sm md:text-base truncate">

        {player.cancionActual?.title ?? "Selecciona una canción"}

      </h3>

      <span class="block text-xs md:text-base
                   text-secondary-text truncate">

        {player.cancionActual?.artist.name ?? "KROMA"}

      </span>

    </div>

  </div>


  <!-- Controles de reproducción -->

  <div class="flex items-center justify-center gap-3 md:gap-2
              md:col-start-2 md:row-start-1">


    <!-- Aleatorio -->

    <button
      type="button"
      onclick={cambiarAleatorio}
      aria-label="Reproducción aleatoria"
      aria-pressed={player.aleatorio}
      class="hidden md:block cursor-pointer
             hover:text-accent transition-colors
             {player.aleatorio ? 'text-accent' : 'text-secondary-text'}"
    >

      <Icon icon="bx:shuffle" class="text-xl" />

    </button>


    <!-- Canción anterior -->

    <button
      type="button"
      onclick={retroceder}
      disabled={!player.cancionActual}
      aria-label="Canción anterior"
      class="hidden md:block cursor-pointer
             hover:text-accent transition-colors
             disabled:opacity-50"
    >

      <Icon icon="boxicons:skip-previous" class="text-3xl" />

    </button>


    <!-- Play / Pause -->

    <button
      type="button"
      onclick={cambiarReproduccion}
      aria-label={player.reproduciendo ? "Pausar" : "Reproducir"}
      class="flex items-center justify-center
             size-9 md:size-8 text-on-accent
             bg-accent rounded-full cursor-pointer
             hover:scale-105 transition-transform
             disabled:opacity-50"
    >

      {#if player.cargando}

    <Icon
        icon="tabler:loader-2"
        class="text-2xl animate-spin"
    />

{:else}

    <Icon
        icon={player.reproduciendo
            ? "boxicons:pause"
            : "boxicons:play"}
        class="text-2xl"
    />

{/if}

    </button>


    <!-- Canción siguiente -->

    <button
      type="button"
      onclick={siguienteCancion}
      disabled={!player.cola.length}
      aria-label="Canción siguiente"
      class="cursor-pointer hover:text-accent
             transition-colors disabled:opacity-50"
    >

      <Icon icon="boxicons:skip-next" class="text-2xl md:text-3xl" />

    </button>


    <!-- Repetir -->

    <button
      type="button"
      onclick={cambiarRepeticion}
      aria-label="Repetir canción"
      aria-pressed={player.repetir}
      class="hidden md:block cursor-pointer
             hover:text-accent transition-colors
             {player.repetir ? 'text-accent' : 'text-secondary-text'}"
    >

      <Icon
        icon="boxicons:repeat-alt-filled"
        class="text-xl"
      />

    </button>

  </div>


  <!-- Control de volumen -->

  <div class="hidden md:flex md:col-start-3
              md:row-start-1 md:row-span-2
              gap-2 items-center justify-end">


    <!-- Silenciar -->

    <button
      type="button"
      onclick={silenciar}
      aria-label={player.volumen === 0 ? "Activar sonido" : "Silenciar"}
      class="cursor-pointer hover:text-accent"
    >

      <Icon
        icon={player.volumen === 0
          ? "boxicons:volume-mute"
          : "boxicons:volume-full"}
        class="text-2xl shrink-0"
      />

    </button>


    <!-- Barra de volumen -->

    <input
    type="range"
    min="0"
    max="1"
    step="0.01"
    value={player.volumen}
    oninput={ajustarVolumen}
    aria-label="Volumen"
    class="barra-player w-20 lg:w-32 xl:w-48
           h-2 rounded-full appearance-none
           cursor-pointer overflow-hidden"
    style:background={`linear-gradient(
        to right,
        var(--color-accent) ${player.volumen * 100}%,
        var(--color-secondary-text) ${player.volumen * 100}%
    )`}
/>

  </div>


  <!-- Barra de progreso -->

  <div class="col-span-2 md:col-span-1
              md:col-start-2 md:row-start-2
              flex items-center gap-2 w-full">

    <span class="hidden md:block text-sm shrink-0">

      {formatearTiempo(tiempoActual)}

    </span>


    <!-- Barra interactiva -->

   <input
    type="range"
    min="0"
    max={duracion || 1}
    step="0.1"
    value={tiempoActual}
    oninput={cambiarTiempo}
    disabled={!player.cancionActual || duracion <= 0}
    aria-label="Progreso de la canción"
    class="barra-player w-full min-w-0 h-1 md:h-2
           rounded-full appearance-none cursor-pointer
           overflow-hidden disabled:opacity-50"
    style:background={`linear-gradient(
        to right,
        var(--color-accent) ${progreso}%,
        var(--color-secondary-text) ${progreso}%
    )`}
/>

    <span class="hidden md:block text-sm shrink-0">

      {formatearTiempo(duracion)}

    </span>

  </div>

</div>


<style>
  .barra-volumen {
    -webkit-appearance: none;
    appearance: none;
    border-radius: 9999px;
    border: none;
}

.barra-volumen::-webkit-slider-runnable-track {
    height: 8px;
    border-radius: 9999px;
    background: transparent;
}

.barra-volumen::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-accent);
    border: none;
}

.barra-volumen::-moz-range-track {
    height: 8px;
    border-radius: 9999px;
    background: transparent;
}

.barra-volumen::-moz-range-thumb {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-accent);
    border: none;
}
</style>
