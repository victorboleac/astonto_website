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
  // Header photos. The "Tall" (tablet) and "Phone" ones are the same photos with the plain desk or sky extended upwards.
  // Leone Venter, https://unsplash.com/photos/VieM9BdZKFo
  homeHero: { src: "/images/home-hero-bg.jpg", alt: "", width: 2400, height: 1000 },
  homeHeroTall: { src: "/images/home-hero-tall.jpg", alt: "", width: 1600, height: 2000 },
  homeHeroPhone: { src: "/images/home-hero-phone.jpg", alt: "", width: 1600, height: 2000 },
  // Jinsoo Choi, https://unsplash.com/photos/1BTChaVjW9I
  constructionHero: { src: "/images/construction-hero-bg.jpg", alt: "", width: 2400, height: 897 },
  constructionHeroTall: { src: "/images/construction-hero-tall.jpg", alt: "", width: 1600, height: 2000 },
  constructionHeroPhone: { src: "/images/construction-hero-phone.jpg", alt: "", width: 1600, height: 2000 },
  // Mediamodifier, https://unsplash.com/photos/I3HPUolh5hA (brand name on the calculator removed)
  accountantsHero: { src: "/images/accountants-hero-bg.jpg", alt: "", width: 2400, height: 967 },
  accountantsHeroTall: { src: "/images/accountants-hero-tall.jpg", alt: "", width: 1600, height: 2000 },
  accountantsHeroPhone: { src: "/images/accountants-hero-phone.jpg", alt: "", width: 1600, height: 2000 },
  // Andrew Neel, https://unsplash.com/photos/cckf4TsHAuw
  homeWork: {
    src: "/images/home-work.jpg",
    alt: "A laptop, a phone, a mug of coffee and a handwritten notepad on a wooden desk",
    width: 2000,
    height: 1000,
  },
  // Brett Jordan, https://unsplash.com/photos/XzJAk8MqxTo
  constructionWork: {
    src: "/images/construction-work.jpg",
    alt: "Scaffolding and a ladder around a house being extended with new blockwork",
    width: 2000,
    height: 1000,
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
