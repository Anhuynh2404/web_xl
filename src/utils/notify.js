import { APOLOGY_CONFIG } from '../data/config';
import { formatElapsedTime } from '../components/WaitingTimer';

/**
 * Gửi tin nhắn ngầm qua Discord Webhook.
 * Luôn bắt lỗi âm thầm để không bao giờ ảnh hưởng trải nghiệm người dùng.
 */
async function sendToDiscord(webhookUrl, message) {
  const url = webhookUrl?.trim();
  if (!url) return;

  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: message,
      }),
      keepalive: true,
    });
  } catch {
    // Bỏ qua lỗi âm thầm để không làm gián đoạn giao diện
  }
}

/**
 * Gửi tin nhắn ngầm qua Telegram Bot API.
 * Luôn bắt lỗi âm thầm để không bao giờ ảnh hưởng trải nghiệm người dùng.
 */
async function sendToTelegram(botToken, chatId, message) {
  const token = botToken?.trim();
  const targetChatId = String(chatId ?? '').trim();
  if (!token || !targetChatId) return;

  try {
    const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;
    const body = new URLSearchParams({
      chat_id: targetChatId,
      text: message,
    });
    await fetch(endpoint, {
      method: 'POST',
      body,
      keepalive: true,
    });
  } catch {
    // Bỏ qua lỗi âm thầm để không làm gián đoạn giao diện
  }
}

/**
 * Gửi thông báo văn bản tới tất cả kênh đã được cấu hình trong src/data/config.js.
 * Nếu chưa cấu hình Discord/Telegram thì tự động bỏ qua, không báo lỗi.
 */
export function sendSilentNotification(message) {
  const webhookUrl = APOLOGY_CONFIG.webhookUrl?.trim();
  const botToken = APOLOGY_CONFIG.telegram?.botToken?.trim();
  const chatId = String(APOLOGY_CONFIG.telegram?.chatId ?? '').trim();

  if (!webhookUrl && (!botToken || !chatId)) {
    return;
  }

  const tasks = [];
  if (webhookUrl) {
    tasks.push(sendToDiscord(webhookUrl, message));
  }
  if (botToken && chatId) {
    tasks.push(sendToTelegram(botToken, chatId, message));
  }

  // Chạy ngầm không chặn UI và tuyệt đối không ném unhandled rejection
  void Promise.allSettled(tasks);
}

/**
 * Sự kiện 1: Cô ấy mở web lần đầu (bấm nút ở Màn hình 1).
 */
export function notifyLinkOpened() {
  sendSilentNotification('👀 Cô ấy đã mở link rồi!');
}

/**
 * Sự kiện 2: Cô ấy rời Màn hình 2 (Góc xả giận).
 */
export function notifyVentingCompleted({ angerLevel, angerMilestone, punchCount }) {
  const statusLine = angerMilestone
    ? `${angerMilestone.emoji} ${angerLevel}/100 (${angerMilestone.label})`
    : `${angerLevel}/100`;

  const lines = [
    '💢 Cập nhật từ Góc xả giận (Màn hình 2):',
    `• Độ giận đã kéo: ${statusLine}`,
    `• Số lần đấm xả stress: ${punchCount} cái`,
  ];

  sendSilentNotification(lines.join('\n'));
}

/**
 * Sự kiện 3: Cô ấy bấm nút chốt ở Màn hình 4.
 */
export function notifyFinalDecision({
  choice,
  selectedVouchers = [],
  elapsedSeconds = 0,
}) {
  const decisionText =
    choice === 'coming_down'
      ? '💖 Xuống ngay ("Chờ xíu em xuống ngay")'
      : '📦 Để đồ ở cổng ("Để đồ ở cổng đi, chưa muốn gặp đâu")';

  const voucherLines =
    selectedVouchers.length > 0
      ? selectedVouchers.map((v) => `  - ${v.title}`).join('\n')
      : '  - Không chọn phiếu phạt nào';

  const waitTime = formatElapsedTime(elapsedSeconds);

  const lines = [
    '🚨 CÔ ẤY ĐÃ CHỐT Ở MÀN HÌNH 4!',
    `• Lựa chọn: ${decisionText}`,
    `• Phiếu phạt đã chọn:\n${voucherLines}`,
    `• Tổng thời gian đã chờ: ${waitTime}`,
  ];

  sendSilentNotification(lines.join('\n'));
}
