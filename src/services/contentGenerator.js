import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateLessonContent(topic, difficulty = 'beginner') {
  try {
    const prompt = `Create an educational crypto lesson about "${topic}" for ${difficulty} level users. 
    Include:
    1. Clear explanation of concepts
    2. Real-world examples
    3. Key takeaways
    4. Common mistakes to avoid
    
    Make it engaging and easy to understand. Limit to 500-800 words.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating lesson content:', error);
    return `Learn about ${topic} in this comprehensive lesson covering the fundamentals and practical applications.`;
  }
}

export async function generateGuideContent(project, riskLevel = 'medium') {
  try {
    const prompt = `Create a DeFi project guide for "${project}" with ${riskLevel} risk level.
    Include:
    1. Project overview and purpose
    2. How to participate safely
    3. Risk assessment and warnings
    4. Step-by-step instructions
    5. Expected returns and timeframes
    
    Be thorough but concise. Focus on safety and education.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200,
      temperature: 0.6,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating guide content:', error);
    return `Comprehensive guide to ${project} including risk assessment and participation instructions.`;
  }
}