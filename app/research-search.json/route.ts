import { getResearchDirectoryData } from "@/lib/research-directory-data";

export const dynamic = "force-static";

export async function GET() {
  const { searchIndex } = await getResearchDirectoryData();
  return new Response(JSON.stringify(searchIndex), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
