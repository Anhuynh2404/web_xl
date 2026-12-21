/**
 * File cấu hình tập trung cho website xin lỗi.
 * Chỉ cần chỉnh sửa nội dung trong file này để cá nhân hóa toàn bộ trải nghiệm.
 */
export const APOLOGY_CONFIG = {
  // Thông tin cơ bản
  partnerName: 'Yêu già',
  myName: 'Anh đệp trai',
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
    badge: 'Thông báo khẩn · Cách yêu già < 20m',
    warningMessage:
      'Cảnh báo: Có một tên ngốc đang đứng cách em chưa tới 20 mét và rất cần được gặp yêu già.',
    subNote:
      'Yêu già có muốn nghe hắn nói honggg',
    ctaButton: 'Xem hắn định nói gì',
  },

  // Màn hình 2: Góc xả giận
  screen2: {
    badge: 'Góc xả giận',
    title: 'Để xem yêu già giận đến mức độ nào!!',
    sliderLabel: 'Thang đo độ giận',
    defaultAngerLevel: 50,
    angerMilestones: [
      {
        min: 1,
        max: 33,
        image: '/images/anger-1.png',
        emoji: '🥺',
        label: 'Hơi dỗi nhẹ',
        description: 'Vẫn còn thương một xíu, xin lỗi đàng quàng là nguôi liền.',
      },
      {
        min: 34,
        max: 67,
        image: '/images/anger-2.png',
        emoji: '😤',
        label: 'Giận lắm rồi đấy',
        description: '10 nháy may ra hết giậnnnn!',
      },
      {
        min: 68,
        max: 100,
        image: '/images/anger-3.png',
        emoji: '🌋',
        label: 'Muốn đuổi về ngay lập tức',
        description: 'SOS!! Cảnh bảo có động đấttt',
      },
    ],
    punchSection: {
      label: 'Nút xả stress',
      buttonText: 'Bấm để đấm chả cho bõ tức',
      emptyCounterText: 'Chưa đấm cái nào — cứ mạnh tay lên em nhé',
      counterTemplate: 'Đã đấm {count} cái - Đỡ tức hơn chưa yêu già?',
      hitWords: ['Bốp!', 'Ui da!', 'Chát!', 'Đau quá!', 'Anh xin lỗi!'],
      hitIcons: ['👊', '💥', '💢', '⭐', '💫'],
    },
    ctaButton: 'Tiếp tục',
  },

  // 4 cấp độ khuôn mặt khi bấm nút xả stress (Màn hình 2)
  punchStages: [
    {
      level: 1,
      min: 0,
      max: 0,
      image: '/images/punch-1.png',
      status: 'Yêu già chắc ko nỡ ra tay đâu...',
    },
    {
      level: 2,
      min: 1,
      max: 5,
      image: '/images/punch-2.png',
      status: 'Ái da, hẹ hẹ chưa xi nhê!',
    },
    {
      level: 3,
      min: 6,
      max: 15,
      image: '/images/punch-3.png',
      status: 'Omgg a biết lõi gòi, yêu đừng đánh nữaaa...',
    },
    {
      level: 4,
      min: 16,
      max: Infinity,
      image: '/images/punch-4.png',
      status: 'Tàn tạ luôn gòi !yêu già thật độc ácccc!',
    },
  ],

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
        'Yêu già, anh xin lỗi yêu già, mấy ngày qua có hơi nóng tính và làm yêu già phải tổn thương',
    },
    {
      id: 'card-2',
      stepLabel: '02 / 03',
      category: 'Cảm xúc của yêu',
      title: 'Anh hiểu yêu già đã rất buồn và tủi thân.',
      content:
        'A biết a làm vậy sẽ gây tổn thương đến yêu già, nhưng a cũng chỉ muốn yêu già hiểu anh thêm một chútt, yêu già tha lỗi cho anh nha',
    },
    {
      id: 'card-3',
      stepLabel: '03 / 03',
      category: 'Cam kết của anh',
      title: 'Từ nay nha',
      content:
        'Từ nay, a không có cái kiểu thử lòng với lại sẽ nhường nhịn yêu như xưa mò, nhưng mà cũng mong yêu già hạn chế gậy sự đấm nhau lại hể. Anh thương em nhất',
    },
  ],

  // Màn hình 4: Cú chốt ngoài đời thực & Danh sách phiếu phạt
  screen4: {
    badge: 'Ngoài đời thực',
    messageTemplate:
      'Yêu già nấu ăn xong chưa, a đói bụng qué điii',
    vouchersHeading: 'Phiếu phạt / Yêu cầu chuộc lỗi',
    vouchersSubheading: 'Yêu già chọn đi hen, a sẵn lòng gòi',
    primaryAction: 'Chờ xíu em xuống ngay',
    secondaryAction: 'Về điii đồ đáng ghétttt',
    confirmations: {
      coming_down: {
        title: 'Hẹ hẹ yêu hết giận ròi, anh đứng đây đợi yêu.',
        message:
          'Yêu già xuống với anhhhhhhhhhhhh',
        badge: 'Đang chờ em xuống',
      },
      leave_at_gate: {
        title: 'Ok yêu già',
        message:
          'Tủi thân qué điiii',
        badge: 'Thui a về đây',
      },
    },
  },

  // Danh sách "phiếu phạt" / yêu cầu chuộc lỗi (Màn hình 4)
  punishmentVouchers: [
    {
      id: 'voucher-1',
      title: '1 chầu buffe tự chọn',
      description: 'Chọn thoải mái đi già',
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
      title: 'đêm nay a tuyệt lắm',
      description: 'Thức tỉnh sư tử trong người anh vào tối nay',
      tag: 'Chiến thâu đêm',
    },
    {
      id: 'voucher-4',
      title: '1 buổi ăn đấm trọn gói',
      description: 'Đấm khi nào yêu mỏi tay thì thoi.',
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
