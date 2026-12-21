/**
 * File cấu hình tập trung cho website xin lỗi.
 * Chỉ cần chỉnh sửa nội dung trong file này để cá nhân hóa toàn bộ trải nghiệm.
 */
export const APOLOGY_CONFIG = {
  // Thông tin cơ bản
  partnerName: 'Em bé',
  myName: 'Anh',
  waitingTimerPrefix: 'Thời gian anh đang đứng chờ dưới trọ',

  // Nhạc nền (thay bằng link .mp3 hoặc đường dẫn file trong thư mục public/audio/)
  audio: {
    bgMusicUrl: '/audio/ambient.wav',
    labelOn: 'Nhạc: Bật',
    labelOff: 'Nhạc: Tắt',
  },

  // Đồ ăn / nước uống mang theo (tên ngắn gọn dùng chèn trực tiếp vào câu chốt ở Màn hình 4)
  treatText: 'ly trà sữa ít đường và món ăn vặt em thích',
  treats: [
    {
      id: 'drink',
      name: 'Trà sữa ít đường, nhiều trân châu',
      note: 'Vẫn còn mát lạnh, đúng vị em thích',
      category: 'Nước uống',
    },
    {
      id: 'food',
      name: 'Đồ ăn vặt em thích',
      note: 'Anh ghé mua liền trước khi chạy qua trọ',
      category: 'Đồ ăn',
    },
  ],

  // Cấu hình thanh tiến trình 4 bước
  steps: [
    {
      step: 1,
      shortTitle: 'Phá băng',
      headline: 'Cảnh báo ở dưới trọ',
    },
    {
      step: 2,
      shortTitle: 'Góc xả giận',
      headline: 'Xả hết cơn giận trước đã nhé',
    },
    {
      step: 3,
      shortTitle: 'Lời xin lỗi',
      headline: 'Những điều anh muốn nói thật lòng',
    },
    {
      step: 4,
      shortTitle: 'Dưới trọ rồi',
      headline: 'Anh đang đứng chờ ở dưới',
    },
  ],

  // Màn hình 1: Phá băng
  screen1: {
    badge: 'Thông báo khẩn · Cách em < 20m',
    warningMessage:
      'Cảnh báo: Có một tên ngốc đang đứng cách em chưa tới 20 mét và rất cần được nói chuyện.',
    subNote:
      'Hắn đang cầm đồ em thích và chuẩn bị sẵn tinh thần nhận hết lỗi rồi.',
    ctaButton: 'Xem hắn định nói gì',
  },

  // Màn hình 2: Góc xả giận
  screen2: {
    badge: 'Góc xả giận',
    title: 'Cho anh biết em đang giận mức nào đã nhé',
    sliderLabel: 'Thang đo độ giận',
    defaultAngerLevel: 50,
    angerMilestones: [
      {
        min: 1,
        max: 25,
        emoji: '🥺',
        label: 'Hơi dỗi nhẹ',
        description: 'Vẫn còn thương một xíu, nói chuyện tử tế là nguôi liền.',
      },
      {
        min: 26,
        max: 55,
        emoji: '😠',
        label: 'Đang khá bực mình',
        description: 'Đứng dưới đó tự kiểm điểm lại bản thân đi nhé.',
      },
      {
        min: 56,
        max: 80,
        emoji: '😤',
        label: 'Giận lắm rồi đấy',
        description: 'Trà sữa cũng chưa chắc dỗ nổi lúc này đâu nha!',
      },
      {
        min: 81,
        max: 100,
        emoji: '🌋',
        label: 'Muốn đuổi về ngay lập tức',
        description: 'Báo động đỏ! Đề nghị thành khẩn hết mức có thể.',
      },
    ],
    punchSection: {
      label: 'Nút xả stress',
      buttonText: 'Bấm để đấm cho bõ tức',
      emptyCounterText: 'Chưa đấm cái nào — cứ mạnh tay lên em nhé',
      counterTemplate: 'Đã đấm {count} cái - Đỡ tức hơn chưa?',
      hitWords: ['Bốp!', 'Ui da!', 'Chát!', 'Đau quá!', 'Anh xin lỗi!'],
    },
    ctaButton: 'Tiếp tục',
  },

  // Màn hình 3: Lời xin lỗi (Tông nghiêm túc, tối giản - 3 thẻ)
  screen3: {
    eyebrow: 'Nói thật lòng',
    swipeHint: 'Vuốt ngang hoặc bấm Tiếp theo',
    nextCardButton: 'Tiếp theo',
    finalCtaButton: 'Nghe câu cuối nha',
  },
  apologyCards: [
    {
      id: 'card-1',
      stepLabel: '01 / 03',
      category: 'Nhận lỗi thẳng thắn',
      title: 'Lỗi này là ở anh.',
      content:
        'Anh không muốn tìm lý do hay biện minh cho bản thân nữa. Trong chuyện vừa rồi, cách anh cư xử và nói chuyện đã hoàn toàn sai, thiếu sự tinh tế và vội vàng. Anh thật lòng xin lỗi em.',
    },
    {
      id: 'card-2',
      stepLabel: '02 / 03',
      category: 'Cảm xúc của em',
      title: 'Anh hiểu em đã rất buồn và tủi thân.',
      content:
        'Khi ở trong vị trí của em, việc bị người mình thương làm tổn thương thực sự rất khó chịu. Em có hoàn toàn lý do để giận, và anh không hề xem nhẹ cảm xúc lúc này của em.',
    },
    {
      id: 'card-3',
      stepLabel: '03 / 03',
      category: 'Cam kết của anh',
      title: 'Anh sẽ thay đổi từ những điều cụ thể.',
      content:
        'Từ nay, mỗi khi hai đứa bất đồng, anh sẽ dừng lại hít thở và lắng nghe em nói hết trước khi phản ứng. Anh sẽ đặt cảm xúc của em lên trước cái tôi của mình, không để em phải ấm ức một mình nữa.',
    },
  ],

  // Màn hình 4: Cú chốt ngoài đời thực & Danh sách phiếu phạt
  screen4: {
    badge: 'Ngoài đời thực',
    messageTemplate:
      'Anh không giỏi nói qua tin nhắn, anh đang đứng ở dưới trọ rồi. Trên tay anh có {treat}, nó sắp nguội/tan đá rồi đó.',
    vouchersHeading: 'Phiếu phạt / Yêu cầu chuộc lỗi',
    vouchersSubheading: 'Em có thể chọn 1 hoặc nhiều phiếu, anh chấp hành hết.',
    primaryAction: 'Chờ xíu em xuống ngay',
    secondaryAction: 'Để đồ ở cổng đi, chưa muốn gặp đâu',
    confirmations: {
      coming_down: {
        title: 'Anh thấy rồi, anh đứng ngay đây đợi em.',
        message:
          'Em cứ từ từ xuống thôi, không cần vội đâu. Anh cầm sẵn đồ và đứng ngay chỗ quen thuộc đợi em nhé.',
        badge: 'Đang chờ em xuống',
      },
      leave_at_gate: {
        title: 'Ok anh để cẩn thận ở cổng rồi về ngay, nhớ lấy vào ăn nha.',
        message:
          'Anh tôn trọng không gian của em. Khi nào em thấy thoải mái hơn thì nhắn cho anh một tiếng nhé. Đừng bỏ bữa nha em.',
        badge: 'Đã gửi đồ cẩn thận ở cổng',
      },
    },
  },

  // Danh sách "phiếu phạt" / yêu cầu chuộc lỗi (Màn hình 4)
  punishmentVouchers: [
    {
      id: 'voucher-1',
      title: '1 chầu ăn tự chọn',
      description: 'Em thích ăn gì cứ chỉ, anh đưa đi và bao trọn gói.',
      tag: 'Vô thời hạn',
    },
    {
      id: 'voucher-2',
      title: '1 tuần nghe lời',
      description: 'Nói gì nghe nấy, không cãi nửa lời, gọi là có mặt.',
      tag: 'Cam kết 100%',
    },
    {
      id: 'voucher-3',
      title: '1 ly trà sữa full topping',
      description: 'Thèm lúc nào ship ngay lúc đó, đúng quán em mê.',
      tag: 'Giao tận nơi',
    },
    {
      id: 'voucher-4',
      title: '1 buổi đi dạo & nghe em xả hết lòng',
      description: 'Không điện thoại, chỉ lắng nghe em nói chuyện.',
      tag: 'Bất cứ khi nào',
    },
  ],

  // Cấu hình thông báo thời gian thực về điện thoại (chỉ cần điền 1 trong 2 hoặc cả 2)
  // 1. Discord Webhook URL (vd: https://discord.com/api/webhooks/...)
  webhookUrl: '',
  // 2. Telegram Bot API (lấy từ @BotFather và @userinfobot)
  telegram: {
    botToken: '9146405677:AAF1iocO8H5bBsjDsdx0lOFHhhvfYn4arAk',
    chatId: '8297385362',
  },
};
