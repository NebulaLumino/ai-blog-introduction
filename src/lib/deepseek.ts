import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateBlogIntro(params: {
  blogTitle: string; targetAudience: string; articleAngle: string; wordCountTarget: string; tone: string;
}): Promise<string> {
  const prompt = `You are an expert content strategist and copywriter. Generate 5 irresistible blog post introductions for:

**Blog Post Title:** ${params.blogTitle}
**Target Audience:** ${params.targetAudience}
**Article Angle:** ${params.articleAngle}
**Word Count Target:** ${params.wordCountTarget}
**Tone:** ${params.tone}

Generate 5 introduction variations, each using a different opening hook type:
1. **Question Hook** — opens with a thought-provoking question
2. **Statistic Hook** — opens with a surprising or alarming data point
3. **Story Hook** — opens with a brief, compelling anecdote
4. **Bold Claim Hook** — opens with a contrarian or provocative statement
5. **Contrarian Take Hook** — opens by challenging a popular belief

For each:
- Include the hook (1-2 sentences)
- Brief context setting (1 sentence)
- Clear thesis statement (1 sentence)
- Target ~${params.wordCountTarget} words per intro
- End with a smooth transition to the body

Format as clean markdown with ## headers, clearly labeled by hook type.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 2500,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
