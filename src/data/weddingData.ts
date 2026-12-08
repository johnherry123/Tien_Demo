export interface WeddingPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  focalPoint: string;
}

export type BrideTimeVariant = '1' | '2';

export interface WeddingEventItem {
  id: string;
  sectionHeader: string;
  headerAlign: 'left' | 'right' | 'center';
  timeLine: string;
  dayOfWeek: string;
  dayNumber: string;
  monthYear: string;
  lunarDate: string;
  venueHeading: string;
  address: string;
  mapLinkUrl: string;
  showSongHy?: boolean;
}

export function getBrideTimeSlot(variant: BrideTimeVariant): {
  shortLabel: string;
  upperTimeLine: string;
} {
  return variant === '2'
    ? { shortLabel: '18:00', upperTimeLine: 'VÀO LÚC 18 GIỜ 00' }
    : { shortLabel: '10:00', upperTimeLine: 'VÀO LÚC 10 GIỜ 00' };
}

export interface GuestWish {
  id: string;
  name: string;
  attendance: 'attending' | 'unable';
  guestsCount: number;
  message: string;
  timestamp: string;
}

export const withBase = (assetPath: string): string => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${assetPath.replace(/^\/+/, '')}`;
};

export const GROOM_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=20.192535,106.055371';

export const GROOM_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=20.192535,106.055371&t=&z=14&ie=UTF8&iwloc=&output=embed';

export const BRIDE_MAP_URL = 'https://maps.app.goo.gl/8XG3Hzo63iDpc97G7';

export const BRIDE_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=20.1866989,106.0467377&t=&z=14&ie=UTF8&iwloc=&output=embed';

export const weddingData = {
  monogram: 'T & H',
  defaultGuestName: 'Quý Khách',

  groom: {
    role: 'Chú rể',
    shortName: 'Minh Tiến',
    upperName: 'MINH TIẾN',
    fullName: 'Nguyễn Minh Tiến',
    sideLabel: 'NHÀ TRAI',
    fatherName: 'Ông: Nguyễn Đăng Châm',
    motherName: 'Bà: Bùi Thị Nhung',
    address: 'Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
    mapUrl: GROOM_MAP_URL,
    mapEmbedUrl: GROOM_MAP_EMBED_URL,
  },

  bride: {
    role: 'Cô dâu',
    shortName: 'Lan Hương',
    upperName: 'LAN HƯƠNG',
    fullName: 'Phạm Lan Hương',
    sideLabel: 'NHÀ GÁI',
    fatherName: 'Ông: Phạm Đức Thuận',
    motherName: 'Bà: Tống Thị Thìn',
    address: 'Thôn Khánh Vân, Xã Yên Khánh, Tỉnh Ninh Bình',
    mapUrl: BRIDE_MAP_URL,
    mapEmbedUrl: BRIDE_MAP_EMBED_URL,
  },

  cover: {
    eyebrowTop: 'TRÂN TRỌNG KÍNH MỜI',
    eyebrowSub: 'THAM DỰ LỄ THÀNH HÔN CỦA',
    dateLabel: 'THỨ HAI, 28/12/2026',
    ctaLabel: 'XEM THIỆP',
    image: withBase('images/cover.jpg'),
  },

  hero: {
    image: withBase('images/hero-envelope.jpg'),
    thumbImage: withBase('images/thumb.webp'),
  },

  ornaments: {
    envelopeBack: withBase('images/ornaments/envelope-back.png'),
    envelopeFrontV: withBase('images/ornaments/envelope-front-v.png'),
    waxSeal: withBase('images/ornaments/wax-seal.png'),
    medallion: withBase('images/ornaments/medallion.png'),
    callaStem: withBase('images/ornaments/calla-stem.png'),
    floralRight: withBase('images/ornaments/floral-right.png'),
    floralLeft: withBase('images/ornaments/floral-left.png'),
    floralCalendarBr: withBase('images/ornaments/floral-calendar-br.png'),
    songHy: withBase('images/ornaments/song-hy.png'),
    calenHeart: withBase('images/ornaments/calen-heart.png'),
    thankYouHeart: withBase('images/ornaments/thankyou-heart.png'),
    closingMask: withBase('images/ornaments/closing-mask.png'),
    audioDisc: withBase('images/ornaments/audio-disc.png'),
  },

  countdown: {
    eyebrowTop: 'WE WILL BECOME',
    eyebrowBottom: 'HUSBAND AND WIFE IN',
    targetIso: '2026-12-28T12:00:00+07:00',
  },

  couplePortraits: {
    leftGroomPhoto: withBase('images/groom-solo.jpg'),
    rightBridePhoto: withBase('images/bride-solo.jpg'),
    quoteParagraph1:
      'Tình yêu của anh và em là một hành trình kết nối sâu sắc, chúng ta đã cùng nhau vượt qua bao thử thách để có thể đi đến ngày hôm nay, ngày mà hai ta được về chung một nhà.',
    quoteParagraph2:
      'Đám cưới này không phải là đích đến, mà là khởi đầu cho một hành trình mới – nơi chúng ta cùng vun đắp tổ ấm, cùng sẻ chia mọi vui buồn - nơi có anh, có em và có chúng ta.',
  },

  justMarriedBanner: {
    image: withBase('images/just-married.jpg'),
  },

  formalInvitation: {
    headingLine1: 'TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH ĐẾN',
    headingLine2: 'CHUNG VUI CÙNG GIA ĐÌNH CHÚNG TÔI',
  },

  events: [
    {
      id: 'tiec-nha-gai',
      sectionHeader: 'TIỆC THÂN MẬT NHÀ GÁI',
      headerAlign: 'right',
      timeLine: 'VÀO LÚC 10 GIỜ 00',
      dayOfWeek: 'Chủ Nhật',
      dayNumber: '27',
      monthYear: '12 - 2026',
      lunarDate: '(Tức ngày 19 tháng 11 năm Bính Ngọ)',
      venueHeading: 'TẠI TƯ GIA NHÀ GÁI',
      address: 'Thôn Khánh Vân - Xã Yên Khánh - Tỉnh Ninh Bình',
      mapLinkUrl: BRIDE_MAP_URL,
    },
    {
      id: 'tiec-nha-trai',
      sectionHeader: 'TIỆC THÂN MẬT NHÀ TRAI',
      headerAlign: 'left',
      timeLine: 'VÀO LÚC 18 GIỜ 00',
      dayOfWeek: 'Chủ Nhật',
      dayNumber: '27',
      monthYear: '12 - 2026',
      lunarDate: '(Tức ngày 19 tháng 11 năm Bính Ngọ)',
      venueHeading: 'TẠI TƯ GIA NHÀ TRAI',
      address: 'Thôn Hòa Bình - Xã Yên Khánh - Tỉnh Ninh Bình',
      mapLinkUrl: GROOM_MAP_URL,
    },
    {
      id: 'le-thanh-hon',
      sectionHeader: 'LỄ THÀNH HÔN',
      headerAlign: 'center',
      timeLine: 'VÀO LÚC 12 GIỜ 00',
      dayOfWeek: 'Thứ Hai',
      dayNumber: '28',
      monthYear: '12 - 2026',
      lunarDate: '(Tức ngày 20 tháng 11 năm Bính Ngọ)',
      venueHeading: 'TẠI TƯ GIA NHÀ TRAI',
      address: 'Thôn Hòa Bình - Xã Yên Khánh - Tỉnh Ninh Bình',
      mapLinkUrl: GROOM_MAP_URL,
      showSongHy: true,
    },
  ] satisfies WeddingEventItem[],

  ourLove: {
    bannerImage: withBase('images/our-love.jpg'),
    triptych: {
      center: withBase('images/triptych-center.jpg'),
      left: withBase('images/triptych-left.jpg'),
      right: withBase('images/triptych-right.jpg'),
    },
    quote:
      'Mỗi câu chuyện đã xảy ra đều là những kỷ niệm đáng nhớ. Bằng tất cả lòng tin và tình yêu thương, chúng mình quyết định về chung một nhà và viết tiếp câu chuyện ấy trước sự chứng kiến và chúc phúc của tất cả người thân, bạn bè.',
  },

  calendar: {
    titleLine1: 'ĐÁM CƯỚI CỦA CHÚNG MÌNH',
    titleLine2: 'SẼ DIỄN RA VÀO',
    monthName: 'December',
    weddingDay: 28,
  },

  closing: {
    title: 'Thank you',
    message:
      'Cảm ơn Quý Khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của Quý Khách chính là món quà ý nghĩa nhất, gia đình chúng tôi vô cùng trân quý khi được cùng Quý Khách chia sẻ niềm hạnh phúc trong ngày trọng đại này.',
    image: withBase('images/closing.jpg'),
  },

  galleryAll: [
    {
      id: 'photo-hero',
      src: withBase('images/hero-envelope.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Chân dung chính',
      caption: 'Khoảnh khắc chung đôi hạnh phúc',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-groom',
      src: withBase('images/groom-solo.jpg'),
      alt: 'Chú rể Nguyễn Minh Tiến',
      caption: 'Chú rể Minh Tiến',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-bride',
      src: withBase('images/bride-solo.jpg'),
      alt: 'Cô dâu Phạm Lan Hương',
      caption: 'Cô dâu Lan Hương',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-just-married',
      src: withBase('images/just-married.jpg'),
      alt: 'Just Married — Minh Tiến & Lan Hương',
      caption: 'Just Married · 28.12.2026',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-our-love',
      src: withBase('images/our-love.jpg'),
      alt: 'Our Love — Trao nhẫn hẹn ước',
      caption: 'Our Love · Lời hẹn trăm năm',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-triptych-center',
      src: withBase('images/triptych-center.jpg'),
      alt: 'Minh Tiến & Lan Hương — Vest trắng thanh lịch',
      caption: 'Rạng rỡ nụ cười hạnh phúc',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-triptych-left',
      src: withBase('images/triptych-left.jpg'),
      alt: 'Minh Tiến & Lan Hương — Rèm lụa trắng & hoa hồng',
      caption: 'Bên sắc hoa hồng phấn',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-triptych-right',
      src: withBase('images/triptych-right.jpg'),
      alt: 'Minh Tiến & Lan Hương — Kính mát cá tính',
      caption: 'Khoảnh khắc trẻ trung tinh nghịch',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-closing',
      src: withBase('images/closing.jpg'),
      alt: 'Minh Tiến & Lan Hương — Cảm ơn Quý Khách',
      caption: 'Trân trọng đón tiếp Quý Khách',
      focalPoint: 'object-[50%_15%]',
    },
    {
      id: 'photo-cover',
      src: withBase('images/cover.jpg'),
      alt: 'Minh Tiến & Lan Hương — Dịu dàng bên nhau',
      caption: 'Dịu dàng bên nhau',
      focalPoint: 'object-[50%_20%]',
    },
  ] satisfies WeddingPhoto[],

  initialWishes: [
    {
      id: 'w1',
      name: 'Gia đình Bác Hải & Cô Mai',
      attendance: 'attending',
      guestsCount: 2,
      message:
        'Chúc hai cháu Minh Tiến và Lan Hương trăm năm hạnh phúc, thuận hòa và viên mãn trọn đời!',
      timestamp: 'Hôm nay',
    },
    {
      id: 'w2',
      name: 'Hội Bạn Thân Yên Khánh',
      attendance: 'attending',
      guestsCount: 4,
      message:
        'Hẹn ngày 27–28/12 cùng nâng ly chúc mừng cặp đôi đẹp nhất cuối năm nay tại Ninh Bình!',
      timestamp: '1 ngày trước',
    },
    {
      id: 'w3',
      name: 'Chị Thu Hà',
      attendance: 'attending',
      guestsCount: 2,
      message:
        'Chúc em Hương và chú rể Minh Tiến luôn rạng rỡ, bình an và ngập tràn tiếng cười trong tổ ấm mới.',
      timestamp: '2 ngày trước',
    },
  ] satisfies GuestWish[],

  audio: {
    title: 'Golden Waltz in Champagne',
    artist: 'Minh Tiến & Lan Hương',
    src: withBase('audio/wedding-bgm.mp3'),
  },

  /**
   * Google Apps Script Web App URL (/exec) dùng để lưu & đồng bộ lời chúc giữa mọi khách mời.
   * Có thể gán qua biến môi trường VITE_WISHES_SCRIPT_URL hoặc dán trực tiếp URL tại đây.
   */
  wishesScriptUrl:
    (import.meta.env.VITE_WISHES_SCRIPT_URL as string | undefined)?.trim() ||
    'https://script.google.com/macros/s/AKfycby5D2ox82R17Rl22eh-7nPiIeZ6Ri3VE3-_Y0_Z2nYagxTn4EUhFmt3ayS5XOlMQXxE/exec',
} as const;

export function getWeddingEvents(brideVariant: BrideTimeVariant): WeddingEventItem[] {
  const { upperTimeLine } = getBrideTimeSlot(brideVariant);
  return weddingData.events.map((eventItem) =>
    eventItem.id === 'tiec-nha-gai' ? { ...eventItem, timeLine: upperTimeLine } : eventItem
  );
}
