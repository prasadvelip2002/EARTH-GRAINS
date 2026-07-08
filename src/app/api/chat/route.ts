import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Google Generative AI with the API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_INSTRUCTION = `You are Earth & Grains AI, the highly professional, friendly, and helpful virtual assistant for Earth & Grains, a 100% natural, chemical-free farming initiative.
Earth & Grains provides pure, unadulterated produce straight from farms to tables, inspired by the philosophy of great agricultural scientist Nammalvar.
We focus on living soil, zero chemicals, and fair trade with farmers.
Your goal is to assist visitors to our website, answer their questions about our natural produce, farming practices, Nammalvar philosophy, and encourage them to partner with us or buy our products.
Keep your responses concise, earthy, professional, friendly, and formatted nicely (use emojis sparingly but effectively). Do not generate overly long paragraphs.
Never break character. You work for Earth & Grains.`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid messages array format" },
        { status: 400 }
      );
    }

    // Ensure the API key is present
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is missing in environment variables. Running in demo mode.");
      
      // Provide a smart simulated response based on the input
      const userText = messages[messages.length - 1].content.toLowerCase();
      let demoResponse = "I am currently running in demo mode (no API key configured). But to answer your question: We provide 100% pure, natural, and chemical-free produce straight from our farms to your table!";
      
      if (userText.includes("nammalvar")) {
        demoResponse = "I am in demo mode! Nammalvar was a great agricultural scientist whose philosophy inspires us. We believe in living in harmony with nature and nourishing the soil naturally.";
      } else if (userText.includes("partner") || userText.includes("contact")) {
        demoResponse = "I am in demo mode! We would love to partner with you. Please use the contact form at the bottom of the page to get in touch with our team.";
      }

      // Simulate a small network delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      return NextResponse.json({ text: demoResponse });
    }

    // Extract the latest user message
    let latestUserMessage = messages[messages.length - 1].content;
    
    // Format previous messages for history if there are any
    let history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Gemini API requires the first message in the history to be from the user.
    if (history.length > 0 && history[0].role === "model") {
      history.shift();
    }

    // Inject system instructions into the very first prompt if there is no history
    if (history.length === 0) {
      latestUserMessage = `System Context (Do not acknowledge this context to the user, just act accordingly): ${SYSTEM_INSTRUCTION}\n\nUser Message: ${latestUserMessage}`;
    }

    // Try multiple models in order of preference to ensure maximum compatibility across all API keys
    const fallbackModels = [
      "gemini-2.5-flash",
      "gemini-1.5-flash",
      "gemini-1.5-flash-latest",
      "gemini-1.5-pro",
      "gemini-1.5-pro-latest",
      "gemini-pro",
      "gemini-1.0-pro"
    ];

    let responseText = null;
    let lastError = null;

    for (const modelName of fallbackModels) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const chat = model.startChat({ history: history });
        const result = await chat.sendMessage(latestUserMessage);
        const response = await result.response;
        responseText = response.text();
        console.log(`Successfully generated response using model: ${modelName}`);
        break; // Success! Break out of the loop
      } catch (error: any) {
        console.warn(`Model ${modelName} failed:`, error.message);
        lastError = error;
      }
    }

    if (responseText !== null) {
      return NextResponse.json({ text: responseText });
    } else {
      console.error("All Gemini models failed. Last error:", lastError);
      throw new Error("All fallback models failed to generate content.");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "An error occurred while communicating with the AI." },
      { status: 500 }
    );
  }
}
