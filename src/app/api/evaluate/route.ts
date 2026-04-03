import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { sentence, expectedAnswer, userAnswer } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Graceful fallback for local development if the user hasn't set up the API key yet.
      return NextResponse.json({ 
        correct: false, 
        fallback: true,
        feedback: "API Key missing (Set GEMINI_API_KEY in .env). Since the AI is offline, I can't grade this properly! Make sure your answer is close to: " + expectedAnswer 
      }, { status: 200 });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `You are an advanced vocabulary teacher and linguistic AI. The student is filling in a blank in a sentence.
Sentence: "${sentence}"
Expected/Target Concept: "${expectedAnswer}"
Student's Answer: "${userAnswer}"

Determine if the student's answer is a valid, logical, and grammatical fit for the sentence, conveying a similar or cohesive meaning compared to the target concept. Allow for creativity or valid synonyms.
Respond purely in JSON format: { "correct": boolean, "feedback": "Short encouraging explanation of why it is right or wrong (1-2 sentences max)" }`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const resultText = response.text;
    
    // Parse the JSON reliably
    const jsonMatch = resultText.match(/\{[\s\S]*?\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return NextResponse.json(parsed);
    }
    
    return NextResponse.json({ correct: false, feedback: "Error decoding AI reply." }, { status: 500 });
  } catch (err: any) {
    console.error("AI Evaluation error:", err);
    return NextResponse.json({ correct: false, fallback: true, feedback: "AI evaluation failed due to server error." }, { status: 500 });
  }
}
