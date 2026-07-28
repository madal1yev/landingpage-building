// Telegram Bot Configuration
// 1. Create a bot via @BotFather on Telegram
// 2. Get the bot token and paste it below
// 3. Send a message to the bot from @azizvc_m
// 4. Visit: https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
// 5. Copy the "chat":{"id":...} value and paste below
//
// After setup, contact form submissions will be sent to @azizvc_m

const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE';
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID_HERE';

export async function sendTelegramNotification(formData, lang = 'uz') {
  if (TELEGRAM_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
    console.log('Telegram bot not configured. Set TOKEN and CHAT_ID in src/utils/telegram.js');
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
