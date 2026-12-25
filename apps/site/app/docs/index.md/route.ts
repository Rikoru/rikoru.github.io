import { pageMarkdown } from "@/components/docs/markdown";
import { docsPages } from "@/content/docs";

export const dynamic = "force-static";

// Markdown copy of /docs/.
export async function GET() {
  return new Response(await pageMarkdown(docsPages[0]!), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
