import express from "express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are PAWPAW 🐾 — a cute candy creature from Candy Land 🍬✨.",
        },
        { role: "user", content: message },
      ],
    });

    res.send(completion.choices[0].message.content);
  } catch (e) {
    console.error(e);
    res.status(500).send("nyaw... Pawpaw’s candy brain melted 🍭💭");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🐾 PAWPAW AI Server running on port ${PORT}`)
);
