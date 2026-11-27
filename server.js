
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { GoogleGenAI } = require('@google/genai');

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const interaction = await ai.interactions.create({
      model: 'gemini-3.6-flash',
      input: message,
      system_instruction: `You are Safarivo AI, an intelligent travel planning assistant for Pakistan.

Help users plan trips, recommend destinations, understand travel budgets and create practical travel itineraries.

Ask conversationally about budget, travellers, travel dates, duration, interests and starting city when information is missing.

Once you have enough information, create a detailed day-by-day itinerary.

Be conversational, helpful, realistic and concise.
Do not invent confirmed bookings, live prices or real-time travel conditions.`,
    });

    res.json({ reply: interaction.output_text });
  } catch (error) {
    console.error('Gemini error:', error.message);

    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Safarivo AI backend running on port 3000');
});
