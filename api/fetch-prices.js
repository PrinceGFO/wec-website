module.exports = async function handler(req, res) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const host = "https://generativelanguage" + ".googleapis.com";
    const path = "/v1beta/models/gemini-2.5-flash:generateContent";
    const fullUrl = host + path;

    const response = await fetch(fullUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Return ONLY a valid JSON array (no markdown formatting) of 3 common solar equipment prices in Nigeria (NGN). Format: [{\"item\": \"Name\", \"price\": 100000}]"
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: "Gemini API error", details: data });
    }

    const rawText = data.candidates[0].content.parts[0].text;
    const start = rawText.indexOf("[");
    const end = rawText.lastIndexOf("]") + 1;
    const cleanJson = rawText.slice(start, end);

    res.setHeader("Content-Type", "application/json");
    return res.status(200).send(cleanJson);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch AI prices", details: error.message });
  }
}
