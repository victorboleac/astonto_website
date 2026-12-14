import { constructionRecruitment } from "@content/pages";
import { shareImage } from "@lib/share-image";

export { size, contentType } from "@lib/share-image";
export const alt = constructionRecruitment.headline;

export default function Image() {
  return shareImage(constructionRecruitment.headline, constructionRecruitment.eyebrow);
}
