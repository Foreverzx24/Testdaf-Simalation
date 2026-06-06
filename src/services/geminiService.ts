/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestPart, TestPartType } from "../types";

function addWavHeader(base64Pcm: string, sampleRate: number = 24000): string {
  const binaryString = atob(base64Pcm);
  const len = binaryString.length;
  const buffer = new ArrayBuffer(44 + len);
  const view = new DataView(buffer);

  // RIFF identifier
  view.setUint32(0, 0x52494646, false); // "RIFF"
  // file length
  view.setUint32(4, 36 + len, true);
  // RIFF type
  view.setUint32(8, 0x57415645, false); // "WAVE"
  // format chunk identifier
  view.setUint32(12, 0x666d7420, false); // "fmt "
  // format chunk length
  view.setUint32(16, 16, true);
  // sample format (raw)
  view.setUint16(20, 1, true);
  // channel count
  view.setUint16(22, 1, true);
  // sample rate
  view.setUint32(24, sampleRate, true);
  // byte rate (sample rate * block align)
  view.setUint32(28, sampleRate * 2, true);
  // block align (channel count * bytes per sample)
  view.setUint16(32, 2, true);
  // bits per sample
  view.setUint16(34, 16, true);
  // data chunk identifier
  view.setUint32(36, 0x64617461, false); // "data"
  // data chunk length
  view.setUint32(40, len, true);

  // write PCM data
  for (let i = 0; i < len; i++) {
    view.setUint8(44 + i, binaryString.charCodeAt(i));
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export async function generateHV1(topicText?: string): Promise<TestPart> {
  const response = await fetch("/api/generate-hv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ partNum: 1, topicText })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Failed to generate HV1 (status ${response.status})`);
  }

  const result = await response.json();
  const data = result.part;
  
  return {
    id: 1,
    title: data.title,
    type: TestPartType.SHORT_ANSWER,
    transcript: data.transcript,
    translation: data.translation,
    questions: data.questions,
  };
}

export async function generateHV2(topicText?: string): Promise<TestPart> {
  const response = await fetch("/api/generate-hv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ partNum: 2, topicText })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Failed to generate HV2 (status ${response.status})`);
  }

  const result = await response.json();
  const data = result.part;
  
  return {
    id: 2,
    title: data.title,
    type: TestPartType.TRUE_FALSE,
    transcript: data.transcript,
    translation: data.translation,
    questions: data.questions,
  };
}

export async function generateHV3(topicText?: string): Promise<TestPart> {
  const response = await fetch("/api/generate-hv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ partNum: 3, topicText })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Failed to generate HV3 (status ${response.status})`);
  }

  const result = await response.json();
  const data = result.part;
  
  return {
    id: 3,
    title: data.title,
    type: TestPartType.SHORT_ANSWER,
    transcript: data.transcript,
    translation: data.translation,
    questions: data.questions,
  };
}

export async function generateAudios(text: string, speakers: { name: string, voice: string }[]): Promise<string[]> {
  const response = await fetch("/api/generate-audios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, speakers })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Failed to generate TTS audios (status ${response.status})`);
  }

  const result = await response.json();
  const base64Audios: string[] = result.base64Audios;
  
  return base64Audios.map(base64 => addWavHeader(base64, 24000));
}

export function evaluateAnswers(part: TestPart, userAnswers: string[]): boolean[] {
  const normalize = (s: string) => s.toLowerCase().replace(/[.,!?;:]/g, "").trim();

  return part.questions.map((q, i) => {
    const user = normalize(userAnswers[i] || "");
    const correct = normalize(q.correctAnswer);

    if (part.type === TestPartType.TRUE_FALSE) {
      return user === correct;
    }

    // Local grading for SHORT_ANSWER
    if (user === correct) return true;
    if (user.includes(correct) || correct.includes(user)) return true;

    // Keyword matching
    if (q.keywords && q.keywords.length > 0) {
      const matches = q.keywords.filter(kw => user.includes(normalize(kw)));
      // If at least 70% of keywords match, consider it correct
      return (matches.length / q.keywords.length) >= 0.7;
    }

    // Fallback: simple word overlap
    const cWords = correct.split(/\s+/).filter(w => w.length > 2);
    if (cWords.length === 0) return user === correct;
    const matches = cWords.filter(w => user.includes(w));
    return (matches.length / cWords.length) >= 0.6;
  });
}
