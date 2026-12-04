export interface Album {
  id: string;
  title: string;
  image: string;
  thumbnail: string;

  artist: {
    id: string;
    name: string;
    image: string;
    thumbnail: string;
  };
}
