export interface Track {
  id: string;
  title: string;
  audio: string;

  artist: {
    id: string;
    name: string;
    image: string;
    thumbnail: string;
  };

  album: {
    id: string;
    title: string;
    image: string;
    thumbnail: string;
  };
}
