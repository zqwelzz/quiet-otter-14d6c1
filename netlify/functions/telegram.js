
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!token) {
    return { statusCode: 500, body: "Bot token is not configured" };
  }

  if (
    secret &&
    event.headers["x-telegram-bot-api-secret-token"] !== secret
  ) {
    return { statusCode: 401, body: "Unauthorized" };
  }

  try {
    const update = JSON.parse(event.body || "{}");
    const message = update.message;

    if (!message || !message.text) {
      return { statusCode: 200, body: "OK" };
    }

    if (message.text.trim() === "/start") {
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: message.chat.id,
            text: "🌯 Добро пожаловать в SHAWARMA EMPIRE!\n\nГотов построить свою сеть шаурмичных?",
            reply_markup: {
              inline_keyboard: [[
                {
                  text: "🎮 Играть",
                  web_app: {
                    url: "https://quiet-otter-14d6c1.netlify.app"
                  }
                }
              ]]
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error("Telegram API error");
      }
    }

    return { statusCode: 200, body: "OK" };
  } catch (error) {
    return { statusCode: 500, body: "Internal error" };
  }
};
