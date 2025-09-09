import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface GeneratedPost {
    post: string;
    sources: {
        uri: string;
        title: string;
    }[];
    topic: string;
}

export const generateLinkedInPost = async (constraint?: { type: 'new' | 'same', topic?: string | null }): Promise<GeneratedPost> => {
  const alertTopics = [
    '"Mitsui O.S.K. Lines" MOL',
    'AI in maritime',
    'artificial intelligence ship',
    'human element in shipping',
    'ITF (International Transport Workers\' Federation)',
    'latest AI productivity tools',
    'LATEST APPLICATION TRACKING SYSTEM',
    'seafarer statistics',
    'SEAFARERS UNION',
    'webinar maritime seafarer'
  ];

  let topicSelectionPrompt = `First, perform a web search to find the latest, most significant news, data, or developments related to ALL of these 10 topics: ${alertTopics.join(', ')}. Evaluate the results to find the SINGLE topic that offers the most compelling, recent, and data-driven information suitable for an expert analysis.`;

  if (constraint?.type === 'new' && constraint.topic) {
    topicSelectionPrompt = `First, perform a web search to find the latest, most significant news related to these topics: ${alertTopics.join(', ')}. You MUST select a different topic than the last one, which was "${constraint.topic}". Find the next most compelling topic.`;
  } else if (constraint?.type === 'same' && constraint.topic) {
    topicSelectionPrompt = `Focus exclusively on the topic: "${constraint.topic}". Perform a detailed web search to gather the most recent and relevant data points for this specific topic.`;
  }

  const prompt = `
    You are an AI content strategist for Captain Vijayaraghavan, a seasoned seafarer and respected thought leader in the maritime industry.
    Your task is to analyze his list of Google Alert topics, identify the single most newsworthy topic (respecting any constraints), and then draft a LinkedIn post about it in his specific, authoritative style.

    **Step 1: Identify the Best Topic.**
    ${topicSelectionPrompt}

    **Step 2: Generate the LinkedIn Post.**
    Once you have identified the single best topic from your analysis, compose a LinkedIn post based on the specific, recent information you found for it. The post MUST adhere to the following strict structure and tone:

    1.  **Opening:** Start the post with either "As an experienced seafarer," or "As a seasoned seafarer,".
    2.  **Structure:** Use these exact markdown headers:
        ### The Numbers
        ### Industry Implications
        ### Moving Forward
    3.  **Content under Headers:**
        -   **### The Numbers:** Based on your focused search on the chosen topic, pull out 2-4 compelling recent data points. Present them as a bulleted list. For each data point, you MUST provide an inline citation in markdown format \`[Source](URL)\`. The URL must be from the sources you found.
        -   **### Industry Implications:** Analyze what these numbers mean for the chosen topic.
        -   **### Moving Forward:** Offer a forward-looking perspective on the chosen topic.
    4.  **Tone:** Professional, authoritative, and passionate. The writing must sound authentically human and engaging. Avoid overly complex sentences and robotic phrases. The voice is that of a confident expert sharing personal insights, not a machine just reporting data.
    5.  **Hashtags:** Conclude with 15-20 relevant hashtags.
    6.  **Length:** Keep the entire post concise and well under the 2,500 character limit to ensure it's easily readable on LinkedIn.

    **Output Format:**
    Your final output MUST be structured as follows, with no other text or explanation:
    1. A line indicating the topic you chose, like this: \`TOPIC_CHOSEN: [The topic you selected]\`
    2. A blank line.
    3. The full LinkedIn post starting with "As an experienced seafarer,".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
        temperature: 0.8,
        topP: 0.95,
      }
    });

    const fullText = response.text;
    const lines = fullText.split('\n');
    const topicLine = lines.find(line => line.startsWith('TOPIC_CHOSEN:'));
    const topic = topicLine ? topicLine.replace('TOPIC_CHOSEN:', '').trim() : 'General Maritime';
    const post = lines.slice(lines.indexOf(topicLine || '') + 2).join('\n');

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources = rawChunks
        .map((chunk: any) => chunk.web)
        .filter((source: any) => source?.uri && source?.title)
        .map((source: any) => ({ uri: source.uri, title: source.title }));
    
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());

    return { post, sources: uniqueSources, topic };
  } catch (error) {
    console.error("Error generating post:", error);
    throw new Error("Failed to generate post. The model may be unable to find recent news or is experiencing an issue.");
  }
};