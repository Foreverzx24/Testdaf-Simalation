import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality, Type } from "@google/genai";
import "dotenv/config";

const app = express();
const PORT = 3000;

// Increase limit to allow large prompts or generated transcripts
app.use(express.json({ limit: "50mb" }));

// Initialize GoogleGenAI securely on the server
const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const HV1_PROMPT = `
Generate a TestDaF (Test Deutsch als Fremdsprache) Hörverstehen 1 (HV1) listening material.
Context: Everyday university life (e.g., student advisory, cafeteria, library, campus events).
Format: A dialogue between two people (e.g., two students or a student and an employee).
Language: German (B2/C1 level).
Length: Exactly between 400 and 420 words. This is a strict requirement.

IMPORTANT: 
1. Use exactly two speakers named "Person A" and "Person B".
2. Prefix every line in the transcript with the speaker's name (e.g., "Person A: ...", "Person B: ...").
3. Ensure Person A is male and Person B is female in the dialogue context.

Also generate 8 short-answer questions based on the dialogue.
The answers should be concise (1-5 words).
For each question, provide a list of 2-4 key German words (keywords) that MUST be present in a correct answer for it to be considered valid.

Return the result in JSON format with the following structure:
{
  "title": "Title of the dialogue",
  "transcript": "Full German transcript",
  "translation": "Chinese translation of the transcript",
  "questions": [
    {
      "id": 1,
      "text": "Question in German",
      "correctAnswer": "Short answer in German",
      "keywords": ["keyword1", "keyword2"]
    }
  ]
}
`;

const HV2_PROMPT = `
Generate a TestDaF (Test Deutsch als Fremdsprache) Hörverstehen 2 (HV2) listening material.
Context: Academic or scientific interview (e.g., an interview with a professor or researcher about a specific study, technology, or social phenomenon).
Format: An interview between an "Interviewer" and an "Experte" (or "Expertin").
Language: German (C1 level).
Length: Exactly between 550 and 600 words. This is a strict requirement.

IMPORTANT: 
1. Use exactly two speakers named "Interviewer" and "Experte".
2. Prefix every line in the transcript with the speaker's name (e.g., "Interviewer: ...", "Experte: ...").
3. Ensure the content is academic and formal.

Also generate 10 True/False questions based on the interview.
The questions should test understanding of specific details or the expert's opinion.

Return the result in JSON format with the following structure:
{
  "title": "Title of the interview",
  "transcript": "Full German transcript",
  "translation": "Chinese translation of the transcript",
  "questions": [
    {
      "id": 1,
      "text": "Statement in German",
      "correctAnswer": "Richtig"
    }
  ]
}
`;

const HV3_PROMPT = `
Generate a TestDaF (Test Deutsch als Fremdsprache) Hörverstehen 3 (HV3) listening material.
Context: Scientific lecture or presentation (e.g., a professor giving a lecture on a scientific discovery, environmental issue, or social study).
Format: A monologue by a "Sprecher" (or "Sprecherin").
Language: German (C1 level).
Length: Exactly between 550 and 600 words. This is a strict requirement.

IMPORTANT: 
1. Use exactly one speaker named "Sprecher".
2. Prefix every paragraph in the transcript with the speaker's name (e.g., "Sprecher: ...").
3. Ensure the content is highly academic, structured, and formal.

Also generate 7 short-answer questions based on the lecture.
The answers should be concise but may require more detail than HV1 (e.g., 1-10 words).
For each question, provide a list of 3-5 key German words (keywords) that MUST be present in a correct answer for it to be considered valid.

Return the result in JSON format with the following structure:
{
  "title": "Title of the lecture",
  "transcript": "Full German transcript",
  "translation": "Chinese translation of the transcript",
  "questions": [
    {
      "id": 1,
      "text": "Question in German",
      "correctAnswer": "Answer in German",
      "keywords": ["keyword1", "keyword2", "keyword3"]
    }
  ]
}
`;

// Helper endpoint to check API health and key status
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    keyLength: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0
  });
});

// API endpoint to generate listening text and questions (HV1, HV2, HV3)
app.post("/api/generate-hv", async (req, res) => {
  try {
    const { partNum, topicText } = req.body;
    if (!partNum || ![1, 2, 3].includes(Number(partNum))) {
      return res.status(400).json({ error: "Invalid part number. Must be 1, 2, or 3." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY environment variable is not defined on the server." });
    }

    let prompt = "";
    if (partNum === 1) {
      prompt = topicText 
        ? `${HV1_PROMPT}\n\nSPECIFIC TOPIC THEME CONSTRAINT:\nThe listening dialogue MUST revolve strictly around the following theme and scenario:\n"${topicText}"\nAll vocabulary, conversational topics, and subsequent questions must focus on this designated subject.`
        : HV1_PROMPT;
    } else if (partNum === 2) {
      prompt = topicText 
        ? `${HV2_PROMPT}\n\nSPECIFIC TOPIC THEME CONSTRAINT:\nThe listening interview MUST revolve strictly around the following academic/scientific theme and scenario:\n"${topicText}"\nAll vocabulary, expert observations, and subsequent questions must focus on this designated subject.`
        : HV2_PROMPT;
    } else {
      prompt = topicText 
        ? `${HV3_PROMPT}\n\nSPECIFIC TOPIC THEME CONSTRAINT:\nThe scientific lecture MUST revolve strictly around the following academic/scientific theme and scenario:\n"${topicText}"\nAll vocabulary, scientific proofs, and subsequent questions must focus on this designated subject.`
        : HV3_PROMPT;
    }

    // Call Gemini API securely
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            transcript: { type: Type.STRING },
            translation: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  text: { type: Type.STRING },
                  correctAnswer: { type: Type.STRING },
                  keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["id", "text", "correctAnswer"],
              },
            },
          },
          required: ["title", "transcript", "translation", "questions"],
        },
      },
    });

    if (!response.text) {
      throw new Error("Empty response returned from Gemini Model API.");
    }

    const data = JSON.parse(response.text.trim());
    return res.json({ success: true, part: data });
  } catch (error: any) {
    console.error("Error generating listening materials in server.ts:", error);
    return res.status(500).json({
      error: error?.message || error?.toString() || "Unknown error during listening generation."
    });
  }
});

// API endpoint to generate TTS speech chunk
app.post("/api/generate-audios", async (req, res) => {
  try {
    const { text, speakers } = req.body;
    if (!text || !speakers || !Array.isArray(speakers)) {
      return res.status(400).json({ error: "Invalid parameters. text and speakers array are required." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY environment variable is not defined on the server." });
    }

    // Split text into parts strictly under 220 words
    const words = text.split(/\s+/);
    const totalWords = words.length;
    
    // Aim for ~180 words per part
    const targetPartSize = 180;
    const numParts = Math.ceil(totalWords / targetPartSize);
    const idealPartSize = Math.ceil(totalWords / numParts);
    
    const textChunks: string[] = [];
    let currentStart = 0;
    
    for (let p = 0; p < numParts; p++) {
      let currentEnd = Math.min(currentStart + idealPartSize, totalWords);
      
      // Adjust to sentence boundary
      if (currentEnd < totalWords) {
        let bestEnd = currentEnd;
        // Search forward up to 220 words total
        for (let i = 0; i <= (220 - (currentEnd - currentStart)); i++) {
          if (currentEnd + i < totalWords && words[currentEnd + i].match(/[.!?]$/)) {
            bestEnd = currentEnd + i + 1;
            break;
          }
        }
        
        // Search backward
        if (bestEnd === currentEnd) {
          for (let i = 0; i < 40; i++) {
            if (currentEnd - i > currentStart && words[currentEnd - i].match(/[.!?]$/)) {
              bestEnd = currentEnd - i + 1;
              break;
            }
          }
        }
        currentEnd = bestEnd;
      }
      
      textChunks.push(words.slice(currentStart, currentEnd).join(" "));
      currentStart = currentEnd;
      if (currentStart >= totalWords) break;
    }

    const generatePart = async (content: string) => {
      const isMonologue = speakers.length === 1;
      const promptText = isMonologue 
        ? `TTS the following lecture by ${speakers[0].name}:\n${content}`
        : `TTS the following conversation between ${speakers.map(s => s.name).join(" and ")}:\n${content}`;

      const speechConfig: any = {};
      if (isMonologue) {
        speechConfig.voiceConfig = {
          prebuiltVoiceConfig: { voiceName: speakers[0].voice }
        };
      } else {
        speechConfig.multiSpeakerVoiceConfig = {
          speakerVoiceConfigs: speakers.map(s => ({
            speaker: s.name,
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: s.voice }
            }
          }))
        };
      }

      // Call TTS API securely on server-side
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: promptText }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig,
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) throw new Error("Failed to generate audio data parts from Gemini TTS model.");
      return base64Audio;
    };

    // Generate all parts in parallel securely
    const base64Audios = await Promise.all(textChunks.map(chunk => generatePart(chunk)));
    return res.json({ success: true, base64Audios });
  } catch (error: any) {
    console.error("Error generating listen audio speech in server.ts:", error);
    return res.status(500).json({
      error: error?.message || error?.toString() || "Unknown error during TTS audio generation."
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULL-STACK] Express Server running on port ${PORT}`);
  });
}

startServer();
