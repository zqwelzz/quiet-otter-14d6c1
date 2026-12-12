SHAWARMA EMPIRE — Telegram /start setup

This package includes your game and a Netlify Function that replies to /start and /help.

1. Deploy the contents of this ZIP to the SAME Netlify site that hosts your game.
2. In Netlify: Site configuration -> Environment variables, add:
   BOT_TOKEN = the token from BotFather (keep it secret; do not put it in chat or source code)
   GAME_URL = the full HTTPS URL of your deployed game, for example https://your-site.netlify.app/
3. Trigger a new deploy so the function receives the variables.
4. Set the Telegram webhook by opening this URL in your browser, replacing TOKEN and SITE:
   https://api.telegram.org/botTOKEN/setWebhook?url=https://SITE/.netlify/functions/telegram
   Use the actual BotFather token and your actual Netlify site domain. Do not share that URL because it contains the token.
5. Telegram should return {"ok":true,"result":true}. Then open your bot and press Start or send /start.

Function endpoint: /.netlify/functions/telegram
Commands: /start and /help
The bot's reply includes a Telegram Mini App button called “Играть”.
