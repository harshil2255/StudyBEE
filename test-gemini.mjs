// Quick test to verify Gemini API key works
import { config } from 'dotenv';
config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("API Key (first 15 chars):", apiKey?.substring(0, 15));

const models = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-1.5-flash"];

for (const model of models) {
  try {
    console.log(`\nTesting ${model}...`);
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "What is DBMS in one sentence?" }] }],
          systemInstruction: { parts: [{ text: "You are a study tutor." }] }
        })
      }
    );
    const data = await res.json();
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      console.log(`✅ ${model} WORKS:`, data.candidates[0].content.parts[0].text.substring(0, 100));
    } else if (data.error) {
      console.log(`❌ ${model} ERROR:`, data.error.code, data.error.message?.substring(0, 100));
    } else {
      console.log(`⚠️  ${model} unexpected response:`, JSON.stringify(data).substring(0, 200));
    }
  } catch (e) {
    console.log(`❌ ${model} EXCEPTION:`, e.message);
  }
}
