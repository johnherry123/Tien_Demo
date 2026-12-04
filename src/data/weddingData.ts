export interface WeddingPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  focalPoint: string;
}

export interface WeddingEventItem {
  id: string;
  title: string;
  timeLine: string;
  dateDisplay: string;
  lunarDate: string;
  venueHeading: string;
  address: string;
  mapEmbedUrl?: string;
  mapLinkUrl: string;
  showDoubleHappiness?: boolean;
}

export interface GuestWish {
  id: string;
  name: string;
  attendance: 'attending' | 'unable';
  guestsCount: number;
  message: string;
  timestamp: string;
}

const withBase = (assetPath: string): string => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${assetPath.replace(/^\/+/, '')}`;
};

export const GROOM_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=20.192535,106.055371';

export const GROOM_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=20.192535,106.055371&t=&z=15&ie=UTF8&iwloc=&output=embed';

export const BRIDE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=20.186699,106.046738';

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
  },

  cover: {
    eyebrowTop: 'TRÂN TRỌNG KÍNH MỜI',
    eyebrowSub: 'THAM DỰ LỄ THÀNH HÔN CỦA',
    dateLabel: 'THỨ HAI, 28/12/2026',
    ctaLabel: 'XEM THIỆP',
    image: withBase('images/cover.jpg'),
    focalPoint: 'object-[50%_20%]',
  },

  hero: {
    image: withBase('images/hero-envelope.jpg'),
    focalPoint: 'object-[50%_18%]',
    dateDisplay: '28.12.2026',
  },

  ornaments: {
    envelopeFlap: withBase('images/ornaments/envelope-flap.png'),
    envelopeLiner: withBase('images/ornaments/envelope-liner.png'),
    envelopeFront: withBase('images/ornaments/envelope-front.png'),
    floralCalla: withBase('images/ornaments/floral-calla.png'),
    floralRose: withBase('images/ornaments/floral-rose.png'),
    medallion: withBase('images/ornaments/medallion-vintage.png'),
    waxSeal: withBase('images/ornaments/wax-seal.png'),
  },

  countdown: {
    eyebrowTop: 'WE WILL BECOME',
    eyebrowBottom: 'HUSBAND AND WIFE IN',
    targetIso: '2026-12-28T12:00:00+07:00',
  },

  couplePortraits: {
    leftPhoto: withBase('images/couple-1.jpg'),
    rightPhoto: withBase('images/couple-2.jpg'),
    quoteParagraph1:
      'Tình yêu của anh và em là một hành trình kết nối sâu sắc, chúng ta đã cùng nhau vượt qua bao thử thách để có thể đi đến ngày hôm nay, ngày mà hai ta được về chung một nhà.',
    quoteParagraph2:
      'Đám cưới này không phải là đích đến, mà là khởi đầu cho một hành trình mới – nơi chúng ta cùng vun đắp tổ ấm, cùng sẻ chia mọi vui buồn - nơi có anh, có em và có chúng ta.',
  },

  justMarriedBanner: {
    image: withBase('images/just-married.jpg'),
    focalPoint: 'object-[50%_18%]',
  },

  formalInvitation: {
    headingLine1: 'TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH ĐẾN',
    headingLine2: 'CHUNG VUI CÙNG GIA ĐÌNH CHÚNG TÔI',
  },

  events: [
    {
      id: 'bua-tiec-chung-vui',
      title: 'BỮA TIỆC CHUNG VUI',
      timeLine: 'ĐƯỢC TỔ CHỨC VÀO LÚC 10:30 - CHỦ NHẬT',
      dateDisplay: '27.12.2026',
      lunarDate: '(Tức ngày 19 tháng 11 năm Bính Ngọ)',
      venueHeading: 'TẠI TƯ GIA NHÀ TRAI',
      address: 'Thôn Hòa Bình - Xã Yên Khánh - Tỉnh Ninh Bình',
      mapEmbedUrl: GROOM_MAP_EMBED_URL,
      mapLinkUrl: GROOM_MAP_URL,
    },
    {
      id: 'le-thanh-hon',
      title: 'LỄ THÀNH HÔN',
      timeLine: 'ĐƯỢC TỔ CHỨC VÀO LÚC 12:00 - THỨ HAI',
      dateDisplay: '28.12.2026',
      lunarDate: '(Tức ngày 20 tháng 11 năm Bính Ngọ)',
      venueHeading: 'TẠI TƯ GIA NHÀ TRAI',
      address: 'Thôn Hòa Bình - Xã Yên Khánh - Tỉnh Ninh Bình',
      mapLinkUrl: GROOM_MAP_URL,
      showDoubleHappiness: true,
    },
  ] satisfies WeddingEventItem[],

  ourLove: {
    bannerImage: withBase('images/our-love.jpg'),
    bannerFocalPoint: 'object-[50%_18%]',
    triptych: [
      withBase('images/couple-1.jpg'),
      withBase('images/couple-2.jpg'),
      withBase('images/cover.jpg'),
    ],
    quote:
      'Mỗi câu chuyện đã xảy ra đều là những kỷ niệm đáng nhớ. Bằng tất cả lòng tin và tình yêu thương, chúng mình quyết định về chung một nhà và viết tiếp câu chuyện ấy trước sự chứng kiến và chúc phúc của tất cả người thân, bạn bè.',
  },

  calendar: {
    titleLine1: 'ĐÁM CƯỚI CỦA CHÚNG MÌNH',
    titleLine2: 'SẼ DIỄN RA VÀO',
    monthName: 'December',
    year: 2026,
    intimateDay: 27,
    weddingDay: 28,
    event: {
      title: 'Lễ Thành Hôn Nguyễn Minh Tiến & Phạm Lan Hương',
      description:
        'Bữa tiệc chung vui: 10:30 Chủ Nhật 27/12/2026. Lễ Thành Hôn: 12:00 Thứ Hai 28/12/2026 tại Tư Gia Nhà Trai — Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình.',
      location: 'Tư Gia Nhà Trai · Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
      startIsoUtc: '20261228T050000Z',
      endIsoUtc: '20261228T090000Z',
    },
  },

  closing: {
    title: 'Thank you',
    message:
      'Cảm ơn Quý Khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của Quý Khách chính là món quà ý nghĩa nhất, gia đình chúng tôi vô cùng trân quý khi được cùng Quý Khách chia sẻ niềm hạnh phúc trong ngày trọng đại này.',
    image: withBase('images/closing.jpg'),
    focalPoint: 'object-[50%_15%]',
  },

  galleryAll: [
    {
      id: 'photo-hero',
      src: withBase('images/hero-envelope.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Chân dung chính',
      caption: 'Khoảnh khắc chung đôi hạnh phúc',
      focalPoint: 'object-[50%_18%]',
    },
    {
      id: 'photo-cover',
      src: withBase('images/cover.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Hoa tulip trắng',
      caption: 'Dịu dàng bên nhau',
      focalPoint: 'object-[50%_20%]',
    },
    {
      id: 'photo-couple-1',
      src: withBase('images/couple-1.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Rèm lụa trắng & hoa hồng',
      caption: 'Bên sắc hoa hồng phấn',
      focalPoint: 'object-[50%_18%]',
    },
    {
      id: 'photo-couple-2',
      src: withBase('images/couple-2.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Vest trắng thanh lịch',
      caption: 'Rạng rỡ nụ cười hạnh phúc',
      focalPoint: 'object-[50%_18%]',
    },
    {
      id: 'photo-just-married',
      src: withBase('images/just-married.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Just Married',
      caption: 'Just Married · 28.12.2026',
      focalPoint: 'object-[50%_18%]',
    },
    {
      id: 'photo-our-love',
      src: withBase('images/our-love.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Trao nhẫn hẹn ước',
      caption: 'Our Love · Lời hẹn trăm năm',
      focalPoint: 'object-[50%_18%]',
    },
    {
      id: 'photo-closing',
      src: withBase('images/closing.jpg'),
      alt: 'Nguyễn Minh Tiến & Phạm Lan Hương — Cảm ơn Quý Khách',
      caption: 'Trân trọng đón tiếp Quý Khách',
      focalPoint: 'object-[50%_15%]',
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
        'Hẹn ngày 27–28/12 về Thôn Hòa Bình nâng ly chúc mừng cặp đôi đẹp nhất cuối năm nay!',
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
    src: withBase('audio/lullaby-gold.wav'),
  },
} as const;
