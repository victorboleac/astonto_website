/**
 * Photo slots. Victor supplies the photos. To fill a slot, put the file in public/images/ and set `src`.
 * Every slot has fixed proportions, so nothing on the page moves when a photo is added.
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
  homeHero: {
    src: null,
    alt: "A desk with a printed software bill marked up in pen beside an open laptop",
    width: 1600,
    height: 1200,
  },
  homeWork: {
    src: null,
    alt: "A handwritten to-do list of repeated admin jobs next to a keyboard",
    width: 2000,
    height: 1000,
  },
  constructionHero: {
    src: null,
    alt: "A hard hat and a stack of worker documents on a recruitment agency desk",
    width: 1600,
    height: 1200,
  },
  constructionWork: {
    src: null,
    alt: "Paper timesheets from a building site beside a calculator and a phone",
    width: 2000,
    height: 1000,
  },
  accountantsHero: {
    src: null,
    alt: "Client folders and loose receipts stacked beside a laptop on an accountant's desk",
    width: 1600,
    height: 1200,
  },
  accountantsWork: {
    src: null,
    alt: "Two screens side by side with the same figures being copied from one to the other",
    width: 2000,
    height: 1000,
  },
} satisfies Record<string, ImageSlot>;
