import dotenv from "dotenv"
import {GoogleGenAI} from "@google/genai"
dotenv.config();

const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GEMINI_KEY,
});
async function generateContent(code){
    const result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        systemInstructions:`You are an expert software engineer and code reviewer.
Review the code in Markdown.
Explain bugs, improvements, complexity, and provide corrected code if needed.
`,
        contents:code});
    return result.text;
}

// const interaction = await ai.interactions.create({
//   model: "gemini-3.5-flash",
//   input: "Explain how AI works in a few words",
// });

// console.log(interaction.output_text);
export default generateContent;