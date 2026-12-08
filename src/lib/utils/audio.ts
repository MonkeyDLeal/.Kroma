
const cache = new Map<string, Promise<number>>();

let solicitudesActivas = 0;

const pendientes: (() => void)[] = [];

const LIMITE = 3;


export function formatearTiempo(segundos: number) {

    if (!Number.isFinite(segundos)) return "--:--";

    const minutos = Math.floor(segundos / 60);
    const restantes = Math.floor(segundos % 60);

    return `${minutos}:${String(restantes).padStart(2, "0")}`;

}


function procesarPendientes() {

    while (
        solicitudesActivas < LIMITE &&
        pendientes.length > 0
    ) {

        const tarea = pendientes.shift();

        if (tarea) {

            solicitudesActivas++;
            tarea();

        }

    }

}


export function obtenerDuracion(
    url: string
): Promise<number> {

    if (typeof Audio === "undefined" || !url) {

        return Promise.resolve(0);

    }

    const existente = cache.get(url);

    if (existente) return existente;

    const solicitud = new Promise<number>((resolve) => {

        pendientes.push(() => {

            const audio = new Audio();

            let finalizado = false;

            audio.preload = "metadata";

            function finalizar(segundos: number) {

                if (finalizado) return;

                finalizado = true;

                clearTimeout(timeout);

                audio.onloadedmetadata = null;
                audio.onerror = null;

                audio.removeAttribute("src");
                audio.load();

                solicitudesActivas--;

                resolve(segundos);

                procesarPendientes();

            }

            const timeout = setTimeout(
                () => finalizar(0),
                10000
            );

            audio.onloadedmetadata = () => {

                finalizar(
                    Number.isFinite(audio.duration)
                        ? audio.duration
                        : 0
                );

            };

            audio.onerror = () => finalizar(0);

            audio.src = url;

        });

    });

    cache.set(url, solicitud);

    procesarPendientes();

    return solicitud;

}
