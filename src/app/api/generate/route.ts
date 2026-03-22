import { NextRequest, NextResponse } from "next/server";
import { generateBlogIntro } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { blogTitle, targetAudience, articleAngle, wordCountTarget, tone } = await req.json();
    if (!blogTitle) return NextResponse.json({ error: "Blog title is required." }, { status: 400 });
    const result = await generateBlogIntro({
      blogTitle, targetAudience: targetAudience || "Not specified",
      articleAngle: articleAngle || "Not specified",
      wordCountTarget: wordCountTarget || "100-150", tone: tone || "Conversational",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
