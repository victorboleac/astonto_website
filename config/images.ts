/**
 * Photo slots. To change a photo, put the file in public/images/ and set `src` and `alt`.
 * Crop the file to the slot's exact width and height, so nothing on the page moves.
 *
 * Current photos are stock from Unsplash, under the free Unsplash licence (https://unsplash.com/license).
 * They illustrate the subject. Never caption them as Astonto's work, clients or office.
 */
export interface ImageSlot {
  src: string | null;
  alt: string;
  width: number;
  height: number;
}

/** Empty slots are shown, with their description, while the site is in review. Set to false to launch without photos. */
export const SHOW_EMPTY_SLOTS = true;

export const images = {
  // Wesley Tingey, https://unsplash.com/photos/snNHKZ-mGfE
  homeHero: {
    src: "/images/home-hero.jpg",
    alt: "Four tall stacks of paper files, marked with yellow sticky notes, in an office",
    width: 1600,
    height: 1200,
  },
  // Andrew Neel, https://unsplash.com/photos/cckf4TsHAuw
  homeWork: {
    src: "/images/home-work.jpg",
    alt: "A laptop, a phone, a mug of coffee and a handwritten notepad on a wooden desk",
    width: 2000,
    height: 1000,
  },
  // Ümit Yıldırım, https://unsplash.com/photos/9OB46apMbC4
  constructionHero: {
    src: "/images/construction-hero.jpg",
    alt: "A red hard hat on the ground with a blurred building site behind it",
    width: 1600,
    height: 1200,
  },
  // Brett Jordan, https://unsplash.com/photos/XzJAk8MqxTo
  constructionWork: {
    src: "/images/construction-work.jpg",
    alt: "Scaffolding and a ladder around a house being extended with new blockwork",
    width: 2000,
    height: 1000,
  },
  // Tanja Tepavac, https://unsplash.com/photos/81ikZZG7_AA
  accountantsHero: {
    src: "/images/accountants-hero.jpg",
    alt: "A thick stack of paper marked with dozens of coloured sticky tabs",
    width: 1600,
    height: 1200,
  },
  // Kelly Sikkema, https://unsplash.com/photos/xQsoV7Zf5iw
  accountantsWork: {
    src: "/images/accountants-work.jpg",
    alt: "A full ring binder of papers lying on a wooden desk",
    width: 2000,
    height: 1000,
  },

  // Section backgrounds. Decoration behind a flat dark or light layer, so they have no alt text.
  // HYEWON HWANG, https://unsplash.com/photos/YG5DI8OPAME
  homeOffer: {
    src: "/images/home-offer-bg.jpg",
    alt: "",
    width: 2000,
    height: 1200,
  },
  // Clark Gu, https://unsplash.com/photos/BQrqREC-Fyk
  constructionOffer: {
    src: "/images/construction-offer-bg.jpg",
    alt: "",
    width: 2000,
    height: 1200,
  },
  // Luke Caunt, https://unsplash.com/photos/5utYi64hnJ0
  accountantsOffer: {
    src: "/images/accountants-offer-bg.jpg",
    alt: "",
    width: 2000,
    height: 1200,
  },
  // Aiva Apsite, https://unsplash.com/photos/k2TyxTt5WJY
  book: {
    src: "/images/book-bg.jpg",
    alt: "",
    width: 2000,
    height: 1200,
  },
} satisfies Record<string, ImageSlot>;
