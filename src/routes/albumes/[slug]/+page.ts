
import type { PageLoad } from "./$types";
import type { Track } from "#lib/types/tracks.ts";
import type { Album } from "#lib/types/albums.ts";
import { error } from "@sveltejs/kit";

export const load: PageLoad = async ({ params, parent }) => {

    const data = await parent();

    const album = data.albumes.find(
        (album: Album) => album.id === params.slug
    );

    if (!album) {
        error(404, "Álbum no encontrado");
    }

    const cancionesAlbum = data.tracklist.filter(
        (cancion: Track) => cancion.album.id === album.id
    );

    return {
        album,
        cancionesAlbum
    };
};
