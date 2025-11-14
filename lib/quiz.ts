import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateQuizFromText(text: string) {
  // Using gemini-2.5-pro for high-quality quiz generation
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
  const prompt = `Generate a multiple-choice quiz (3 questions) from the following study material. Each question should have 4 options and indicate the correct answer. Return the result as a valid JSON array of objects with fields: question, options (array), and answer (index of correct option).\n\nMaterial:\n${text}`;
  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7 },
    safetySettings: [
      { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
    ],
  });
  const textResponse = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "";
  try {
    const jsonStart = textResponse.indexOf("[");
    const jsonEnd = textResponse.lastIndexOf("]") + 1;
    const jsonString = textResponse.substring(jsonStart, jsonEnd);
    return JSON.parse(jsonString);
  } catch {
    return [];
  }
}

