import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/data/config";
import presentation from "@/data/presentation";

export async function GET(context: { site: string | undefined }) {
  const posts = (await getCollection("posts"))
    .filter((post) => post.data.isPublish && !post.data.isDraft)
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());

  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
    })),
    customData: `<author>${presentation.mail} (${SITE_NAME})</author>`,
  });
}
