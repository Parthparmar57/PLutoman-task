import axios from "axios";

export const generateAIResponse = async (prompt) => {
    const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${process.env.OPENROUTER_MODEL}:generateContent`,
        {
            contents: [
                {
                    parts: [{ text: prompt }]
                }
            ],
            generationConfig: {
                temperature: 0.2,
                responseMimeType: "application/json"
            }
        },
        {
            headers: {
                "x-goog-api-key": process.env.OPENROUTER_API_KEY,
                "Content-Type": "application/json"
            },
            timeout: 20000
        }
    );

    return response.data.candidates[0].content.parts[0].text;
};