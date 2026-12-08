import type { PageLoad } from "./$types";
import type { Track } from "#lib/types/tracks.ts";
import type { Artist } from "#lib/types/artists.ts";
import type { Album } from "#lib/types/albums.ts";

export const load: PageLoad = async ({ url, parent }) => {

    const data = await parent();

    const busqueda = url.searchParams.get("q") ?? "";

    const texto = busqueda.toLowerCase().trim();

    const canciones = data.tracklist.filter(
        (cancion: Track) =>
            cancion.title.toLowerCase().includes(texto) ||
            cancion.artist.name.toLowerCase().includes(texto) ||
            cancion.album.title.toLowerCase().includes(texto)
    );

    const artistas = data.artistas.filter(
        (artista: Artist) =>
            artista.name.toLowerCase().includes(texto)
    );

    const albumes = data.albumes.filter(
        (album: Album) =>
            album.title.toLowerCase().includes(texto) ||
            album.artist.name.toLowerCase().includes(texto)
    );

    return {
        busqueda,
        cancionesEncontradas: canciones,
        artistasEncontrados: artistas,
        albumesEncontrados: albumes
    };
};
