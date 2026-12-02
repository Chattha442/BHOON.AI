// Vercel serverless function. Keep your API key on the server, never in browser code.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "The site owner still needs to add the AI API key in Vercel settings." });
  }

  try {
    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const messages = incoming
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-20)
      .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are Bhoon AI, a helpful, friendly, general-purpose AI assistant. Give clear, accurate, age-appropriate answers. If you are uncertain, say so. Do not claim to have performed actions you have not performed.",
        input: messages.map(m => ({ role: m.role, content: [{ type: "input_text", text: m.content }] }))
      })
    });

    const result = await apiResponse.json();
    if (!apiResponse.ok) {
      console.error("AI provider error:", result);
      return res.status(502).json({ error: "The AI service could not answer right now. Please try again later." });
    }

    const reply = (result.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n")
      .trim();

    return res.status(200).json({ reply: reply || "I couldn't generate a reply. Please try again." });
  } catch (error) {
    console.error("Chat function error:", error);
    return res.status(500).json({ error: "Unexpected server error. Please try again." });
  }
}
