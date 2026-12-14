/**
 * CẤU HÌNH TRUNG TÂM THƯƠNG HIỆU & HỆ SINH THÁI STOCK WOLF
 * -----------------------------------------------------------------------------
 * Thay thế toàn bộ đường dẫn URL thật của bạn (Zalo, Facebook, Substack,
 * YouTube, TikTok và nền tảng Web Trading) tại duy nhất tệp tin này.
 */

export const BRAND_CONFIG = {
  brandName: 'STOCK WOLF',
  siteTitle: 'Sói Già Chứng Khoán',
  tagline: 'Phân tích Vĩ mô · Định giá Doanh nghiệp · Đào tạo Thực chiến',
  logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/wolf_f98e2320.png`,
  contactEmail: 'research@stockwolf.vn',
  location: 'TP. Hồ Chí Minh · Hà Nội',
  copyrightYear: '2026',
} as const;

export const SOCIAL_LINKS = {
  zaloCommunity: {
    label: 'Zalo Community',
    shortLabel: 'Zalo',
    handle: 'Room Thảo Luận Stock Wolf',
    description: 'Cập nhật diễn biến dòng tiền trong phiên và thảo luận trực tiếp cùng đội ngũ nghiên cứu.',
    url: 'https://zalo.me/g/stockwolf-community',
    cta: 'Tham gia Room Zalo',
  },
  zaloPersonalCoaching: {
    label: 'Zalo Coaching 1-1',
    shortLabel: 'Zalo Cá nhân',
    handle: 'Tư vấn Lộ trình 1-1',
    url: 'https://zalo.me/0909888668',
  },
  facebook: {
    label: 'Facebook',
    shortLabel: 'Facebook',
    handle: 'Sói Già Chứng Khoán',
    description: 'Nhật ký giao dịch, góc nhìn sự kiện nóng và bình luận vĩ mô hàng ngày.',
    url: 'https://facebook.com/stockwolf.vn',
    cta: 'Theo dõi Fanpage',
  },
  substack: {
    label: 'Substack',
    shortLabel: 'Substack',
    handle: 'Stock Wolf Weekly Letter',
    description: 'Thư phân tích chuyên sâu gửi trực tiếp vào hộp thư mỗi sáng Chủ Nhật.',
    url: 'https://stockwolf.substack.com',
    cta: 'Đọc trên Substack',
  },
  youtube: {
    label: 'YouTube',
    shortLabel: 'YouTube',
    handle: 'Stock Wolf Research TV',
    description: 'Video mổ xẻ báo cáo tài chính, chu kỳ ngành và nhận định chiến lược tuần.',
    url: 'https://youtube.com/@stockwolfvn',
    cta: 'Xem kênh YouTube',
  },
  tiktok: {
    label: 'TikTok',
    shortLabel: 'TikTok',
    handle: '@soigiachungkhoan',
    description: 'Bản tin nhanh 60 giây giải mã tin vĩ mô, bẫy định giá và tư duy quản trị vốn.',
    url: 'https://tiktok.com/@soigiachungkhoan',
    cta: 'Xem clip ngắn TikTok',
  },
  tradingPlatform: {
    label: 'Stock Wolf Trading Platform',
    shortLabel: 'Vào Web Trading',
    url: 'https://trading.stockwolf.vn',
  },
} as const;

export interface NavItem {
  id: string;
  label: string;
  sectionId: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Trang chủ', sectionId: 'top' },
  { id: 'macro', label: 'Vĩ mô', sectionId: 'hero-editorial' },
  { id: 'equity', label: 'Phân tích Cổ phiếu', sectionId: 'equity-research' },
  { id: 'academy', label: 'Trung tâm Kiến thức', sectionId: 'academy' },
  { id: 'coaching', label: 'Coaching 1-1', sectionId: 'coaching' },
  { id: 'ecosystem', label: 'Hệ sinh thái', sectionId: 'ecosystem' },
];
