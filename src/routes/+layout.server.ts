
import axios from "axios";
import { error } from "@sveltejs/kit";

import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async () => {

    try {

        const [canciones, artists, album] = await Promise.all([

            axios.get(
                "https://leonardoapi.vercel.app/api/tracks",
                { timeout: 15000 }
            ),

            axios.get(
                "https://leonardoapi.vercel.app/api/artists",
                { timeout: 15000 }
            ),

            axios.get(
                "https://leonardoapi.vercel.app/api/albums",
                { timeout: 15000 }
            )

        ]);


        const tracklist = canciones.data.tracks;
        const artistas = artists.data.artists;
        const albumes = album.data.albums;


        if (
            !Array.isArray(tracklist) ||
            !Array.isArray(artistas) ||
            !Array.isArray(albumes)
        ) {

            throw new Error(
                "La API devolvió datos inválidos."
            );

        }


        return {

            tracklist,
            artistas,
            albumes

        };

    } catch (err) {

        console.error("Error al cargar KROMA:", err);

        error(
            503,
            "No pudimos cargar el catálogo musical. Intenta nuevamente."
        );

    }

};
