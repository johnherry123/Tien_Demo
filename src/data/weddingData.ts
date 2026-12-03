export interface FamilySide {
  sideLabel: string;
  role: string;
  fullName: string;
  shortName: string;
  fatherName: string;
  motherName: string;
  address: string;
  mapUrl: string;
  bio: string;
  signature: string;
}

export interface LoveMilestone {
  id: string;
  year: string;
  chapter: string;
  title: string;
  caption: string;
  location: string;
  image: string;
  focalPoint: string;
  align: 'left' | 'right';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  focalPoint: string;
  title: string;
  subtitle: string;
  frame: 'arch' | 'portrait' | 'landscape';
}

export interface WeddingEvent {
  id: string;
  badge: string;
  title: string;
  time: string;
  dateLabel: string;
  lunarDate: string;
  venueName: string;
  address: string;
  dressHint: string;
  mapUrl: string;
  mapButtonLabel: string;
}

export interface DressCodeSwatch {
  id: string;
  name: string;
  hex: string;
  borderHex: string;
  suggestion: string;
  fabricNote: string;
}

export interface BankAccount {
  id: 'groom' | 'bride';
  ownerRole: string;
  accountHolder: string;
  bankName: string;
  bankShort: string;
  accountNumber: string;
  branch: string;
  qrPayload: string;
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
  'https://www.google.com/maps/search/?api=1&query=20.192535400390625,106.05537414550781';

export const BRIDE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=20.18669891357422,106.04673767089844';

export const weddingData = {
  monogram: 'T & H',
  hashtag: '#MinhTienLanHuong2026',
  defaultGuestName: 'Quý Khách & Gia Đình',

  hero: {
    eyebrow: 'TRÂN TRỌNG KÍNH MỜI · LỄ THÀNH HÔN',
    subtitle:
      'Sự hiện diện của Quý vị là niềm vinh hạnh lớn lao cho gia đình chúng tôi trong ngày chung đôi.',
    dateDisplay: '28 · 12 · 2026',
    dayOfWeek: '12 Giờ 00 · Thứ Hai',
    lunarDate: 'Tức ngày 20 tháng 11 năm Bính Ngọ',
    city: 'Yên Khánh, Ninh Bình',
    image: withBase('images/hero.jpg'),
    focalPoint: 'object-[50%_18%]',
  },

  countdown: {
    targetIso: '2026-12-28T12:00:00+07:00',
    year: 2026,
    month: 12, // December 2026
    intimateMealDay: 27, // Chủ Nhật 27/12/2026
    highlightDay: 28, // Thứ Hai 28/12/2026
    monthLabel: 'Tháng Mười Hai · 2026',
    ceremonySummary: '12:00 · Thứ Hai, 28 Tháng 12, 2026 (20/11 Âm lịch Bính Ngọ)',
    calendarEvent: {
      title: 'Lễ Thành Hôn Nguyễn Minh Tiến & Phạm Lan Hương',
      description:
        'Trân trọng đón tiếp Quý Khách tại Gia Đình Nhà Trai — Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình. Bữa cơm thân mật: Chủ Nhật 27/12/2026; Lễ Thành Hôn: 12:00 Thứ Hai 28/12/2026.',
      location: 'Gia Đình Nhà Trai · Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
      startIsoUtc: '20261228T050000Z',
      endIsoUtc: '20261228T090000Z',
    },
  },

  groom: {
    sideLabel: 'Nhà Trai',
    role: 'Chú Rể',
    fullName: 'Nguyễn Minh Tiến',
    shortName: 'Minh Tiến',
    fatherName: 'Ông Nguyễn Đăng Châm',
    motherName: 'Bà Bùi Thị Nhung',
    address: 'Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
    mapUrl: GROOM_MAP_URL,
    bio: 'Trưởng thành từ mảnh đất Yên Khánh bình yên, luôn trân trọng từng khoảnh khắc sum vầy bên gia đình và người thương.',
    signature: 'Minh Tiến',
  } satisfies FamilySide,

  bride: {
    sideLabel: 'Nhà Gái',
    role: 'Cô Dâu',
    fullName: 'Phạm Lan Hương',
    shortName: 'Lan Hương',
    fatherName: 'Ông Phạm Đức Thuận',
    motherName: 'Bà Tống Thị Thìn',
    address: 'Thôn Khánh Vân, Xã Yên Khánh, Tỉnh Ninh Bình',
    mapUrl: BRIDE_MAP_URL,
    bio: 'Dịu dàng, tinh tế và yêu sắc vàng Champagne ấm áp — người giữ ngọn lửa bình yên cho tổ ấm nhỏ mang tên Tiến & Hương.',
    signature: 'Lan Hương',
  } satisfies FamilySide,

  loveStory: [
    {
      id: 'first-chapter',
      year: 'Hành Trình Chung Đôi',
      chapter: 'Chương I',
      title: 'Từ Yên Khánh Đến Một Lời Hứa',
      caption:
        'Cùng sinh ra và lớn lên trên cùng quê hương Yên Khánh, Ninh Bình, những buổi chiều đồng hành đã biến sự thấu hiểu giản dị thành lời hẹn ước trăm năm.',
      location: 'Xã Yên Khánh, Tỉnh Ninh Bình',
      image: withBase('images/story-1.jpg'),
      focalPoint: 'object-[48%_45%]',
      align: 'left',
    },
    {
      id: 'ring-promise',
      year: 'Thu · 2026',
      chapter: 'Chương II',
      title: 'Trao Nhẫn Vàng Son & Lời Chúc Phúc',
      caption:
        'Trong ánh champagne ấm áp và sự chúc phúc của hai bên gia đình Nguyễn – Phạm, hai trái tim sẵn sàng bước chung một mái nhà.',
      location: 'Thôn Hòa Bình & Thôn Khánh Vân',
      image: withBase('images/story-2.jpg'),
      focalPoint: 'object-[50%_45%]',
      align: 'right',
    },
    {
      id: 'sacred-day',
      year: '27 – 28 · 12 · 2026',
      chapter: 'Chương III',
      title: 'Ngày Chung Đôi Rạng Rỡ',
      caption:
        'Kính mong được đón tiếp những người thân thương nhất đến nâng ly chúc mừng trong bữa cơm thân mật và Lễ Thành Hôn trang trọng.',
      location: 'Gia Đình Nhà Trai · Thôn Hòa Bình',
      image: withBase('images/story-3.jpg'),
      focalPoint: 'object-[50%_55%]',
      align: 'left',
    },
  ] satisfies LoveMilestone[],

  gallery: [
    {
      id: 'gal-1',
      src: withBase('images/gallery-1.jpg'),
      focalPoint: 'object-[50%_18%]',
      title: 'Nguyễn Minh Tiến & Phạm Lan Hương',
      subtitle: 'Ảnh Cưới Chính · Studio Portrait',
      frame: 'arch',
    },
    {
      id: 'gal-2',
      src: withBase('images/gallery-2.jpg'),
      focalPoint: 'object-[50%_50%]',
      title: 'Dấu Ấn Champagne & Ngọc Trai',
      subtitle: 'Haute Couture Accessories',
      frame: 'landscape',
    },
    {
      id: 'gal-3',
      src: withBase('images/gallery-3.jpg'),
      focalPoint: 'object-[50%_50%]',
      title: 'Vòng Xoắn Vàng Son',
      subtitle: 'Architectural Embrace',
      frame: 'landscape',
    },
    {
      id: 'gal-4',
      src: withBase('images/gallery-4.jpg'),
      focalPoint: 'object-[50%_55%]',
      title: 'Tơ Lụa Ánh Vàng',
      subtitle: 'Champagne Table Detail',
      frame: 'portrait',
    },
    {
      id: 'gal-5',
      src: withBase('images/gallery-5.jpg'),
      focalPoint: 'object-[50%_55%]',
      title: 'Bàn Tiệc Ánh Nến',
      subtitle: 'Candlelight Reception',
      frame: 'portrait',
    },
    {
      id: 'gal-6',
      src: withBase('images/gallery-6.jpg'),
      focalPoint: 'object-[50%_50%]',
      title: 'Kỷ Vật Trăm Năm',
      subtitle: 'Wedding Bands & Florals',
      frame: 'arch',
    },
  ] satisfies GalleryPhoto[],

  events: [
    {
      id: 'bua-com-than-mat',
      badge: 'Bữa Cơm Thân Mật',
      title: 'Mừng Lễ Thành Hôn',
      time: 'Chủ Nhật · 27.12.2026',
      dateLabel: 'Tháng 12 Năm 2026',
      lunarDate: '(Tức ngày 19 tháng 11 năm Bính Ngọ)',
      venueName: 'Tại: Gia Đình Nhà Trai',
      address: 'Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
      dressHint: 'Kính mời Quý vị tới dự bữa cơm thân mật chung vui cùng gia đình.',
      mapUrl: GROOM_MAP_URL,
      mapButtonLabel: 'Chỉ Đường Đến Nhà Trai',
    },
    {
      id: 'le-thanh-hon',
      badge: 'Nghi Thức Trọng Đại',
      title: 'Lễ Thành Hôn',
      time: "Vào hồi 12 giờ 00' · Thứ Hai",
      dateLabel: '28 · 12 · 2026',
      lunarDate: '(Tức ngày 20 tháng 11 năm Bính Ngọ)',
      venueName: 'Tại: Gia Đình Nhà Trai',
      address: 'Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
      dressHint: 'Rất hân hạnh được đón tiếp Quý Khách & Gia đình tới dự Lễ Thành Hôn.',
      mapUrl: GROOM_MAP_URL,
      mapButtonLabel: 'Chỉ Đường Đến Nhà Trai',
    },
  ] satisfies WeddingEvent[],

  familyLocations: [
    {
      id: 'nha-trai',
      label: 'Tư Gia Nhà Trai',
      parents: 'Ông Nguyễn Đăng Châm · Bà Bùi Thị Nhung',
      person: 'Chú Rể: Nguyễn Minh Tiến',
      address: 'Thôn Hòa Bình, Xã Yên Khánh, Tỉnh Ninh Bình',
      mapUrl: GROOM_MAP_URL,
    },
    {
      id: 'nha-gai',
      label: 'Tư Gia Nhà Gái',
      parents: 'Ông Phạm Đức Thuận · Bà Tống Thị Thìn',
      person: 'Cô Dâu: Phạm Lan Hương',
      address: 'Thôn Khánh Vân, Xã Yên Khánh, Tỉnh Ninh Bình',
      mapUrl: BRIDE_MAP_URL,
    },
  ] as const,

  dressCode: [
    {
      id: 'cream-ivory',
      name: 'Trắng Kem',
      hex: '#F6F0E4',
      borderHex: '#D8C7A0',
      suggestion: 'Sơ mi lụa ngà, áo dài truyền thống hoặc váy dạ tiệc sáng thanh lịch.',
      fabricNote: 'Lụa Satin · Organza · Linen',
    },
    {
      id: 'champagne-gold',
      name: 'Vàng Champagne',
      hex: '#DEC384',
      borderHex: '#B68F3C',
      suggestion: 'Ánh vàng sâm banh dịu nhẹ, tôn lên nét sang trọng và ấm áp ngày cưới.',
      fabricNote: 'Lụa Tơ Tằm · Kim Tuyến Mịn',
    },
    {
      id: 'sand-beige',
      name: 'Be Cát',
      hex: '#CBB99B',
      borderHex: '#9E8764',
      suggestion: 'Vest tông be ấm hoặc đầm xếp ly trang nhã, hài hòa với không gian buổi lễ.',
      fabricNote: 'Cashmere Mỏng · Crepe',
    },
    {
      id: 'formal-black',
      name: 'Đen Lịch Lãm',
      hex: '#1C1917',
      borderHex: '#8A6623',
      suggestion: 'Suit đen cổ điển hoặc trang phục tối màu phối phụ kiện ánh kim tinh giản.',
      fabricNote: 'Nhung Mịn · Len Dệt Cao Cấp',
    },
  ] satisfies DressCodeSwatch[],

  bankAccounts: [
    {
      id: 'groom',
      ownerRole: 'Mừng Cưới Chú Rể',
      accountHolder: 'NGUYEN MINH TIEN',
      bankName: 'Vietcombank · Ngân hàng TMCP Ngoại Thương',
      bankShort: 'VCB',
      accountNumber: '1029 8866 2812',
      branch: 'Chi nhánh Ninh Bình',
      qrPayload:
        'https://img.vietqr.io/image/VCB-102988662812-compact2.png?amount=0&addInfo=Mung%20cuoi%20Minh%20Tien%20Lan%20Huong',
    },
    {
      id: 'bride',
      ownerRole: 'Mừng Cưới Cô Dâu',
      accountHolder: 'PHAM LAN HUONG',
      bankName: 'Techcombank · Ngân hàng TMCP Kỹ Thương',
      bankShort: 'TCB',
      accountNumber: '1903 6688 2712',
      branch: 'Chi nhánh Ninh Bình',
      qrPayload:
        'https://img.vietqr.io/image/TCB-190366882712-compact2.png?amount=0&addInfo=Mung%20cuoi%20Minh%20Tien%20Lan%20Huong',
    },
  ] satisfies BankAccount[],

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
    artist: 'Haute Couture Atelier Strings & Celesta',
    src: withBase('audio/lullaby-gold.wav'),
  },
} as const;
