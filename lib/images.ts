/**
 * Every photo on the website is listed here. To change one, replace `url` and `alt`.
 * Use a full https link, or put your own file in /public and use "/my-photo.jpg".
 * The defaults are stock photos from Unsplash (unsplash.com/license). The children shown are not
 * clients; replace them with your own photos only where you have a parent's permission.
 */
export interface SiteImage { name: string; url: string; alt: string; credit: string }

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const IMAGES = {
  laughing: { name: "Laughing friends", url: u("photo-1607453998774-d533f65dac99"), alt: "Three children sitting on steps, laughing and hugging", credit: "Nathan Dumlao / Unsplash" },
  cubes: { name: "Letter cubes", url: u("photo-1537655780520-1e392ead81f2"), alt: "Two toddlers playing with letter cubes", credit: "Marisa Howenstine / Unsplash" },
  blocks: { name: "Building together", url: u("photo-1758598737977-094cb3ca9ce8"), alt: "A woman and child building with colourful blocks", credit: "Vitaly Gariev / Unsplash" },
  dad: { name: "Big hug", url: u("photo-1624272864537-8ecc72b67958"), alt: "A father hugging his laughing young daughter", credit: "Mieke Campbell / Unsplash" },
  paint: { name: "Paint day", url: u("photo-1503454537195-1dcabb73ffb9"), alt: "A girl covered in colourful paint", credit: "Senjuti Kundu / Unsplash" },
  splash: { name: "Splash", url: u("photo-1489710437720-ebb67ec84dd2"), alt: "A young boy running through a spray of water", credit: "MI PHAM / Unsplash" },
  reading: { name: "Story time", url: u("photo-1472162072942-cd5147eb3902"), alt: "A boy sitting on a bench holding a book", credit: "Ben White / Unsplash" },
  parachute: { name: "Parachute game", url: u("photo-1606092195730-5d7b9af1efc5"), alt: "Children playing with a colourful parachute on grass", credit: "Artem Kniaz / Unsplash" },
  football: { name: "Ball game", url: u("photo-1502086223501-7ea6ecd79368"), alt: "Four boys playing ball on green grass", credit: "Robert Collins / Unsplash" },
  garden: { name: "Garden run", url: u("photo-1770871821382-60ea99b0a941"), alt: "A happy family running together in a sunlit garden", credit: "Aleksandra Sapozhnikova / Unsplash" },
  sofa: { name: "Sofa time", url: u("photo-1758687126877-b37052a20a4d"), alt: "A happy family of three sitting on a couch", credit: "Vitaly Gariev / Unsplash" },
  cheer: { name: "Hooray", url: u("photo-1777421025399-84f3ab1bf18d"), alt: "A young girl with her arms raised in celebration", credit: "Christian Agbede / Unsplash" },
} satisfies Record<string, SiteImage>;

/** Which photo appears where. */
export const PLACES = {
  hero: IMAGES.laughing,
  topics: [IMAGES.splash, IMAGES.dad, IMAGES.cubes, IMAGES.sofa, IMAGES.football, IMAGES.reading],
  gallery: [IMAGES.paint, IMAGES.parachute, IMAGES.blocks, IMAGES.cheer, IMAGES.garden, IMAGES.splash, IMAGES.cubes, IMAGES.dad],
  about: [IMAGES.blocks, IMAGES.garden, IMAGES.reading],
  contact: IMAGES.cheer,
};
