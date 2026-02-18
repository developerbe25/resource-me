
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const suggestUNSPSCCodes = async (description: string): Promise<{code: string, name: string}[]> => {
  if (!process.env.API_KEY) {
    return [
      { code: "43230000", name: "Software" },
      { code: "80100000", name: "Management Advisory Services" },
      { code: "81110000", name: "Computer Services" }
    ];
  }

  try {
    const prompt = `
      Analyze the following product/service description and suggest 3-5 relevant UNSPSC (United Nations Standard Products and Services Code) categories.
      
      Description: "${description}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              code: { type: Type.STRING },
              name: { type: Type.STRING },
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini UNSPSC Error:", error);
    return [{ code: "00000000", name: "Unable to fetch codes (API Error)" }];
  }
};

export const generateProcurementDraft = async (
  category: string,
  requirements: string,
  budget: string,
  unspsc: string,
  problem: string,
  goals: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    return `**DRAFT RFI/RFP DOCUMENT**\n\n**1. Executive Summary**\nRequest for ${category} (${unspsc}).\nProblem: ${problem}\nGoal: ${goals}\n\n**2. Scope of Work**\n${requirements}\n\n**3. Budget**\n${budget}\n\n*(Mock generated content)*`;
  }

  try {
    const prompt = `
      You are a senior procurement consultant. Create a professional, structured Draft RFI/RFP document for the following request:

      **Context:**
      - Category: ${category}
      - UNSPSC Code: ${unspsc}
      - Budget/Scale: ${budget}
      - Business Problem: ${problem}
      - Strategic Goals: ${goals}
      - Specific Requirements: ${requirements}

      **Output Structure:**
      1. **Executive Summary**: Brief overview of the need and the business problem being solved.
      2. **Project Objectives**: Alignment with the stated strategic goals.
      3. **Scope of Work (SOW)**: Detailed breakdown of deliverables based on the requirements.
      4. **Supplier Qualifications**: Recommended mandatory certifications or experience.
      5. **Evaluation Criteria**: A weighted table of how to score bids (Technical vs Financial).
      6. **Timeline**: Suggested milestones.

      Format using clear Markdown headers and bullet points.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Pro for better document generation
      contents: prompt,
    });

    return response.text || "Unable to generate plan. Please try again.";
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    return "An error occurred while generating the procurement plan.";
  }
};

export const analyzeBidComparison = async (bids: any[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Analysis: Based on the current bids, CloudCorp Global offers a balanced mix of technical capability (88/100) and competitive pricing ($75,000). SkyHigh Data has slightly better technical specs but is 9% more expensive. BudgetHost is significantly cheaper but carries technical risk (Score: 60). Recommendation: Proceed with CloudCorp or negotiate with SkyHigh.";
  }

  try {
    const prompt = `
      Act as a Procurement Officer. Analyze the following supplier bids.
      Compare them based on 'amount' (lower is better) and 'technicalScore' (higher is better).
      Identify the best value option, the highest quality option, and the lowest cost option.
      Provide a strategic recommendation on who to shortlist or negotiate with.

      Bids Data: ${JSON.stringify(bids)}

      Output format: A short paragraph followed by 3 key bullet points.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Unable to analyze bids.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "An error occurred while analyzing the bids.";
  }
};

export const chatWithAiBot = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I am a simulated AI assistant. Please configure your API key to chat with Gemini.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: `You are a helpful and knowledgeable AI assistant for Yousource, a SaaS procurement platform.
        
        Your goals:
        1. Answer common queries about Yousource products (Verify, Draft, Match, Escrow) and services.
        2. If a user asks to book a call, schedule a meeting, or speak to a human, provide this link: "https://cal.com/yousource".
        3. If a user asks for email support, provide "info@yousource.com".
        4. Be concise, professional, and friendly.
        
        Platform Info:
        - Yousource Verify: Automated KYC and supplier verification.
        - Yousource Draft: AI-powered RFP/RFI generation.
        - Yousource Match: Intelligent supplier matching.
        - Yousource Escrow: Secure milestone-based payments.
        `,
      },
      history: history
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I'm not sure how to answer that.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the server right now.";
  }
};
