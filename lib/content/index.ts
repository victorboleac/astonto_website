import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { ContentItem, ContentMeta } from "./types";

export type ContentType = "research";

const contentDirectory = path.join(process.cwd(), "content");

// Governance: only reviewed content is ever rendered or listed.
const PUBLISHABLE = new Set(["approved", "published"]);

function toDate(value: unknown): string | undefined {
  return value ? new Date(value as string).toISOString().split("T")[0] : undefined;
}

export function getContentBySlug(type: ContentType, slug: string): ContentItem | null {
  const filePath = path.join(contentDirectory, type, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  if (!PUBLISHABLE.has(data.status)) return null;

  return {
    meta: {
      ...data,
      slug,
      title: data.title || "",
      description: data.description || "",
      status: data.status,
      author: data.author || "ASTONTO Research Team",
      publishedAt: toDate(data.publishedAt),
      modifiedAt: toDate(data.modifiedAt),
      evidenceRefs: data.evidenceRefs || [],
      noindex: data.noindex || false,
      readingTime: data.readingTime,
    } as ContentMeta,
    content,
  };
}

export function getAllContent(type: ContentType): ContentItem[] {
  const dirPath = path.join(contentDirectory, type);
  if (!fs.existsSync(dirPath)) return [];

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".md"))
    .map((file) => getContentBySlug(type, file.replace(/\.md$/, "")))
    .filter((item): item is ContentItem => item !== null)
    .sort((a, b) => (b.meta.publishedAt ?? "").localeCompare(a.meta.publishedAt ?? ""));
}
