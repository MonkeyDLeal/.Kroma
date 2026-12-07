import type { PageLoad } from "./$types";
import type { Artist } from "#lib/types/artists.ts";
import type { Track } from "#lib/types/tracks.ts";
import type { Album } from "#lib/types/albums.ts";
import { error } from "@sveltejs/kit";

export const load: PageLoad = async ({ params, parent }) => {

    const data = await parent();

    const artista = data.artistas.find(
        (artista: Artist) => artista.id === params.slug
    );

    if (!artista) {
        error(404, "Artista no encontrado");
    }

    const cancionesArtista = data.tracklist.filter(
        (cancion: Track) => cancion.artist.id === artista.id
    );

    const albumesArtista = data.albumes.filter(
        (album: Album) => album.artist.id === artista.id
    );

    return {
        artista,
        cancionesArtista,
        albumesArtista
    };
};