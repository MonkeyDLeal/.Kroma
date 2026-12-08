
import type { Track } from "#lib/types/tracks.ts";

export const player = $state({

    cancionActual: null as Track | null,
    reproduciendo: false,

    catalogo: [] as Track[],
    cola: [] as Track[],
    indiceActual: -1,

    volumen: 0.65,
    aleatorio: false,
    repetir: false,

    reinicio: 0,
    cargando: false,
    error: null as string | null,

    duraciones: {} as Record<string, number>

});


// Cargar catálogo general

export function cargarCatalogo(canciones: Track[]) {

    player.catalogo = [...canciones];

    if (player.cola.length === 0) {
        cargarCola(canciones);
    }

}


// Cargar cola

export function cargarCola(canciones: Track[]) {

    player.cola = [...canciones];

    player.indiceActual = canciones.findIndex(
        cancion => cancion.id === player.cancionActual?.id
    );

}


// Reproducir desde un índice

function reproducirIndice(indice: number) {

    const cancion = player.cola[indice];

    if (!cancion) return;

    player.indiceActual = indice;
    player.cancionActual = cancion;
    player.error = null;
    player.reinicio++;
    player.reproduciendo = true;

}


// Reproducir un conjunto de canciones

export function reproducirCola(
    canciones: Track[],
    iniciarAleatorio = false
) {

    if (canciones.length === 0) return;

    cargarCola(canciones);

    player.aleatorio = iniciarAleatorio;

    const indice = iniciarAleatorio
        ? Math.floor(Math.random() * canciones.length)
        : 0;

    reproducirIndice(indice);

}


// Seleccionar una canción

export function seleccionarCancion(
    cancion: Track,
    canciones?: Track[]
) {

    if (canciones?.length) {
        cargarCola(canciones);
    }

    if (!player.cola.some(track => track.id === cancion.id)) {

        const existeEnCatalogo = player.catalogo.some(
            track => track.id === cancion.id
        );

        cargarCola(
            existeEnCatalogo
                ? player.catalogo
                : [cancion]
        );

    }

    if (player.cancionActual?.id === cancion.id) {

        cambiarReproduccion();
        return;

    }

    const indice = player.cola.findIndex(
        track => track.id === cancion.id
    );

    reproducirIndice(indice);

}


// Reproducir o pausar

export function cambiarReproduccion() {

    if (!player.cancionActual) {

        reproducirCola(player.catalogo);
        return;

    }

    player.error = null;
    player.reproduciendo = !player.reproduciendo;

}


// Siguiente canción

export function siguienteCancion() {

    const cantidad = player.cola.length;

    if (cantidad === 0) return;

    let siguiente: number;

    if (player.aleatorio && cantidad > 1) {

        do {

            siguiente = Math.floor(
                Math.random() * cantidad
            );

        } while (siguiente === player.indiceActual);

    } else {

        siguiente = (player.indiceActual + 1) % cantidad;

    }

    reproducirIndice(siguiente);

}


// Canción anterior

export function anteriorCancion() {

    const cantidad = player.cola.length;

    if (cantidad === 0) return;

    const anterior = player.indiceActual <= 0
        ? cantidad - 1
        : player.indiceActual - 1;

    reproducirIndice(anterior);

}


// Control de volumen

export function cambiarVolumen(volumen: number) {

    player.volumen = Math.max(
        0, Math.min(1, volumen)
    );

}


// Reproducción aleatoria

export function cambiarAleatorio() {

    player.aleatorio = !player.aleatorio;

}


// Repetición

export function cambiarRepeticion() {

    player.repetir = !player.repetir;

}


// Guardar duración de una canción

export function guardarDuracion(
    id: string,
    segundos: number
) {

    if (Number.isFinite(segundos) && segundos > 0) {

        player.duraciones[id] = segundos;

    }

}


// Registrar errores del reproductor

export function registrarError(mensaje: string) {

    player.error = mensaje;
    player.cargando = false;
    player.reproduciendo = false;

}
