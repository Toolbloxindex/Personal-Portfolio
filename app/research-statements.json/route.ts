import { getResearchDirectoryData } from "@/lib/research-directory-data";

export const dynamic = "force-static";

export async function GET() {
  const { statements } = await getResearchDirectoryData();
  return new Response(JSON.stringify(statements), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
