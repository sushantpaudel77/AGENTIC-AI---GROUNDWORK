import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { ChatGoogle } from '@langchain/google';
import { ChatGroq } from "@langchain/groq"


dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

app.use(express.json());

// const main = async () => {
//   try {
//     const response = await ai.models.generateContent({
//       model: 'gemini-3.5-flash-lite',
//       contents: 'Explain how AI works in a few words',
//     });

//     console.log('Gemini Response:', response.text);
//   } catch (error) {
//     console.error('Gemini API Error:', error);
//   }
// };

// main();

// Simple Project

// app.post('/chat', async (req, res) => {
//   try {
//     const { prompt } = req.body;

//     if (!prompt || typeof prompt !== 'string') {
//       return res.status(400).json({
//         error: 'Please provide a valid prompt',
//       });
//     }

//     const result = await ai.models.generateContent({
//       model: 'gemini-3.5-flash-lite',
//       contents: prompt,
//     });

//     return res.json({
//       message: 'Gemini Response',
//       response: result.text,
//     });

//   } catch (error) {
//     console.error('Gemini API Error:', error);

//     return res.status(500).json({
//       error: 'Something went wrong while generating response',
//     });
//   }
// });

// Langchain

app.post('/chat', async (req, res) => {
  const { prompt } = req.body;
  const model = new ChatGroq({
    model: 'openai/gpt-oss-120b',
    temperature: 0.7,
    maxOutputTokens: 50,
  });
  const result = await model.invoke([
    {
      role: 'system',
      content: 'you are NEO and my assistant',
    },

    {
      role: 'human',
      content: prompt,
    },
  ]);

  return res.json(result.content);
});

app.listen(PORT, () => {
  console.log(`Server started at ${PORT}`);
});
