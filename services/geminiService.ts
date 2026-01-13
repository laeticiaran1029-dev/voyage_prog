import { GoogleGenAI } from "@google/genai";
import { RoadSegment, Car } from "../types";

const createClient = () => {
    // Check if API key exists to avoid crashing
    if (!process.env.API_KEY) return null;
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const analyzeRouteRisks = async (car: Car, segments: RoadSegment[], weather: string) => {
  const client = createClient();
  if (!client) {
    return "API Key not found. Cannot generate AI analysis.";
  }

  const prompt = `
    Analyze this driving route for a Java-based simulation project called "Voyage".
    
    Context:
    Car: ${car.name} (Width: ${car.width}m, Max Speed: ${car.maxSpeed}km/h).
    Weather: ${weather}.
    Route Segments: ${JSON.stringify(segments.map(s => ({
      from: s.from, to: s.to, dist: s.distance, condition: s.condition, obstacles: s.hasObstacles
    })))}.
    
    Task:
    Provide a short, 2-sentence realistic "Driver's Log" describing a specific "Alea" (Unforeseen event) encountered due to the road condition or weather. Be creative but concise.
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI Analysis unavailable due to network error.";
  }
};