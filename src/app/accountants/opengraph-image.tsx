import { accountants } from "@content/pages";
import { shareImage } from "@lib/share-image";

export { size, contentType } from "@lib/share-image";
export const alt = accountants.headline;

export default function Image() {
  return shareImage(accountants.headline, accountants.eyebrow);
}
