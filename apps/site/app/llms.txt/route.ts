import { llmsTxt } from "@/components/docs/markdown";

export const dynamic = "force-static";

// https://llmstxt.org/: an index of the docs for language models.
export function GET() {
  return new Response(llmsTxt(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
