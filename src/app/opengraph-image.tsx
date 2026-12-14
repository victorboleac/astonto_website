import { home } from "@content/pages";
import { shareImage } from "@lib/share-image";

export { size, contentType } from "@lib/share-image";
export const alt = home.headline;

export default function Image() {
  return shareImage(home.headline, home.eyebrow);
}
