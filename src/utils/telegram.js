// Telegram Bot Configuration
// 
// To enable Telegram notifications:
// 1. Create a bot via @BotFather on Telegram (get the token)
// 2. Send a message to your bot from @azizvc_m
// 3. Visit: https://api.telegram.org/bot<TOKEN>/getUpdates
// 4. Copy the chat ID from the response
// 5. Create a .env file in the project root with:
//    VITE_TELEGRAM_BOT_TOKEN=your_bot_token
//    VITE_TELEGRAM_CHAT_ID=your_chat_id
//
// After setup, contact form submissions will be sent to @azizvc_m

const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || '';

export async function sendTelegramNotification(formData, lang = 'uz') {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log('Telegram bot not configured. Create a .env file with VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID');
    return { success: false, message: 'Bot not configured' };
  }

  const serviceName = formData.service || (lang === 'uz' ? 'Tanlanmagan' : lang === 'ru' ? 'Не выбран' : 'Not selected');
  
  const message = [
    '🏢 <b>Premium Corp - Yangi Ariza</b>',
    '',
    '👤 <b>Ism:</b> ' + formData.name,
    '📞 <b>Telefon:</b> ' + formData.phone,
    '📧 <b>Email:</b> ' + formData.email,
    '📋 <b>Xizmat:</b> ' + serviceName,
    '💬 <b>Xabar:</b> ' + formData.message,
    '',
    '⏰ ' + new Date().toLocaleString('uz-UZ'),
  ].join('\n');

  try {
    const response = await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    
    if (data.ok) {
      return { success: true, message: 'Sent to Telegram' };
    } else {
      console.error('Telegram API error:', data);
      return { success: false, message: data.description || 'Unknown error' };
    }
  } catch (error) {
    console.error('Telegram send error:', error);
    return { success: false, message: error.message };
  }
}
