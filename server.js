const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));

app.post("/api/request", async (req, res) => {
  const { name, phone, package: selectedPackage, consent } = req.body || {};
  if (!consent) return res.status(400).json({ error: "Consent is required." });
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 80)
    return res.status(400).json({ error: "Enter a valid name." });
  if (typeof phone !== "string" || !/^\\+254[17]\\d{8}$/.test(phone))
    return res.status(400).json({ error: "Enter a valid Kenyan mobile number." });
  if (!["Daily betting codes", "Subscription information", "General enquiry"].includes(selectedPackage))
    return res.status(400).json({ error: "Choose an enquiry type." });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({ error: "Telegram is not configured." });

  const message = [
    "New BETTING HUB request",
    `Name: ${name.trim()}`,
    `Phone: ${phone}`,
    `Interested in: ${selectedPackage}`,
    "Consent: Yes"
  ].join("\\n");

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message })
    });
    if (!telegramResponse.ok) return res.status(502).json({ error: "Telegram could not accept the request." });
    return res.json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Could not reach Telegram." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Betting Hub running on ${port}`));