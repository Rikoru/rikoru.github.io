import { pageMarkdown } from "@/components/docs/markdown";
import { docsPages } from "@/content/docs";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return docsPages.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

// Markdown copy of /docs/<slug>/.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const page = docsPages.find((p) => p.slug === slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(await pageMarkdown(page), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
