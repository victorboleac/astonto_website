import { NextResponse } from "next/server";
import { siteConfig } from "@config/site";
import { getAllContent } from "@lib/content";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = siteConfig.url;
  const items = getAllContent("research")
    .filter((item) => !item.meta.noindex)
    .map((item) => {
      const url = `${baseUrl}/research/${item.meta.slug}`;
      return `    <item>
      <title><![CDATA[${item.meta.title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${item.meta.description || ""}]]></description>
      <pubDate>${new Date(item.meta.publishedAt || Date.now()).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ASTONTO Research</title>
    <link>${baseUrl}/research</link>
    <description>${siteConfig.description}</description>
    <language>en-gb</language>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
