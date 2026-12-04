import axios from "axios"

export const load = async () => {
    const canciones = await axios.get('https://leonardoapi.vercel.app/api/tracks')    
    const artists = await axios.get('https://leonardoapi.vercel.app/api/artists')    
    const album = await axios.get('https://leonardoapi.vercel.app/api/albums')    

    return {
        tracklist: canciones.data.tracks,
        artistas: artists.data.artists,
        albumes: album.data.albums
    }
}