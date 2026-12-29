import express from 'express';
import dotenv from 'dotenv';

import { ChatGoogle } from '@langchain/google';
import { TavilySearch } from '@langchain/tavily';
import { createAgent } from 'langchain';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// 1. Initialize the LLM
const model = new ChatGoogle('gemini-3.5-flash-lite');

// 2. Initialize the Tavily search tool
const searchTool = new TavilySearch({
  maxResults: 5,
  topic: 'general',
});

// 3. Create the agent
const agent = createAgent({
  model,
  tools: [searchTool],
});

// 4. Create the API endpoint
app.post('/chat', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({
        error: 'Please provide a valid prompt',
      });
    }

    // 5. Send the user's prompt to the agent
    const result = await agent.invoke({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // 6. Extract the final AI message
    const finalMessage = result.messages.at(-1);

    console.log(finalMessage);

    return res.json({
      answer: finalMessage?.content ?? '',
    });
  } catch (error) {
    console.error('Agent error:', error);

    return res.status(500).json({
      error: 'Something went wrong while processing your request',
    });
  }
});

// 7. Start the server
app.listen(PORT, () => {
  console.log(`Server started at ${PORT}`);
});
