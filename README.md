# BETTING HUB

Mobile-friendly enquiry website. It does **not** imitate Betway and does not request betting-account passwords, PINs or OTPs.

## Upload to GitHub
Upload all files in this folder to the root of a new GitHub repository.

## Deploy
Deploy this repository as a Node web service (for example on Render):
- Build command: `npm install`
- Start command: `npm start`

## Connect Telegram securely
1. Keep the bot token private. Never put it in `index.html`, `script.js`, GitHub, or a screenshot.
2. In Telegram, open your bot and press **Start**.
3. Obtain your own Telegram chat ID using a trusted method, or use a bot-management tool you control.
4. In your hosting provider's environment variables, set:
   - `TELEGRAM_BOT_TOKEN` = your newly regenerated bot token
   - `TELEGRAM_CHAT_ID` = your Telegram chat ID
5. Redeploy/restart the service.

The form sends only the visitor's name, phone number, selected enquiry type, and consent flag to the configured Telegram chat. Do not collect sensitive login credentials.
