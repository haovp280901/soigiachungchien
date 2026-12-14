import {
  ArrowUpRight,
  BookOpen,
  MessageCircle,
  PlaySquare,
  Share2,
  Video,
} from 'lucide-react';
import { BRAND_CONFIG, MAIN_NAV_ITEMS, SOCIAL_LINKS } from '../config';

interface EcosystemFooterProps {
  onNavigate: (sectionId: string, navId: string) => void;
  onOpenCoachingModal: () => void;
}

export function EcosystemFooter({
  onNavigate,
  onOpenCoachingModal,
}: EcosystemFooterProps) {
  const ecosystemChannels = [
    {
      key: 'zalo',
      name: 'Zalo Community',
      handle: SOCIAL_LINKS.zaloCommunity.handle,
      desc: SOCIAL_LINKS.zaloCommunity.description,
      cta: SOCIAL_LINKS.zaloCommunity.cta,
      url: SOCIAL_LINKS.zaloCommunity.url,
      icon: MessageCircle,
    },
    {
      key: 'facebook',
      name: 'Facebook',
      handle: SOCIAL_LINKS.facebook.handle,
      desc: SOCIAL_LINKS.facebook.description,
      cta: SOCIAL_LINKS.facebook.cta,
      url: SOCIAL_LINKS.facebook.url,
      icon: Share2,
    },
    {
      key: 'substack',
      name: 'Substack',
      handle: SOCIAL_LINKS.substack.handle,
      desc: SOCIAL_LINKS.substack.description,
      cta: SOCIAL_LINKS.substack.cta,
      url: SOCIAL_LINKS.substack.url,
      icon: BookOpen,
    },
    {
      key: 'youtube',
      name: 'YouTube',
      handle: SOCIAL_LINKS.youtube.handle,
      desc: SOCIAL_LINKS.youtube.description,
      cta: SOCIAL_LINKS.youtube.cta,
      url: SOCIAL_LINKS.youtube.url,
      icon: PlaySquare,
    },
    {
      key: 'tiktok',
      name: 'TikTok',
      handle: SOCIAL_LINKS.tiktok.handle,
      desc: SOCIAL_LINKS.tiktok.description,
      cta: SOCIAL_LINKS.tiktok.cta,
      url: SOCIAL_LINKS.tiktok.url,
      icon: Video,
    },
  ];

  return (
    <div id="ecosystem">
      {/* Pre-Footer Web Trading CTA Banner */}
      <section
        aria-label="Chuyển tiếp sang Stock Wolf Trading"
        className="bg-[#F4F5F7] border-b border-[#E2E4E8]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="bg-white border border-[#E2E4E8] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B376B]">
                Stock Wolf Trading Platform
              </div>
              <h2 className="mt-2 font-serif text-[22px] sm:text-[28px] font-black leading-snug text-[#0A0A0A]">
                Đã có luận điểm đầu tư? Thực hành và theo dõi bảng giá trực tiếp tại hệ thống Stock Wolf Trading
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Đồng bộ danh mục theo dõi, bộ lọc định giá và biểu đồ dòng tiền thời gian thực trên nền tảng giao dịch chuyên biệt.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={SOCIAL_LINKS.tradingPlatform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Truy cập Web Trading</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bloomberg-Grade Obsidian Footer */}
      <footer className="bg-[#0A0A0A] text-zinc-300">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          {/* Closed-Loop Ecosystem 5-Channel Grid */}
          <div className="pb-12 border-b border-zinc-800">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#C7A6D9]">
                  Mạng lưới Hệ sinh thái Khép kín
                </div>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
                  Kết nối đa nền tảng cùng Sói Già Chứng Khoán
                </h3>
              </div>
              <p className="text-xs text-zinc-400">
                Đọc sâu tại Web · Thảo luận trên Zalo · Nhận thư qua Substack · Xem phân tích trên YouTube &amp; TikTok
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {ecosystemChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.key}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-[#141414] hover:bg-[#1B1720] border border-zinc-800 hover:border-[#5B376B] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="w-5 h-5 text-[#C7A6D9]" />
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                      </div>
                      <div className="mt-3 text-sm font-bold text-white">
                        {channel.name}
                      </div>
                      <div className="text-[11.5px] font-mono text-zinc-400 mt-0.5 truncate">
                        {channel.handle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {channel.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-zinc-800/80 text-xs font-semibold text-[#C7A6D9] group-hover:text-white">
                      {channel.cta}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Multi-Column Brand & Sitemap */}
          <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-zinc-800">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 bg-white rounded-sm p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={BRAND_CONFIG.logoSrc}
                    alt="Logo STOCK WOLF"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </span>
                <div>
                  <div className="text-lg font-extrabold tracking-tight text-white leading-none">
                    {BRAND_CONFIG.brandName}
                  </div>
                  <div className="text-xs text-zinc-400 mt-1">
                    {BRAND_CONFIG.siteTitle}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-zinc-400 max-w-md">
                Cổng thông tin phân tích vĩ mô, định giá doanh nghiệp theo góc nhìn độc lập và trung tâm đào tạo nhà đầu tư chứng khoán kỷ luật tại Việt Nam.
              </p>
              <div className="mt-4 text-xs font-mono text-zinc-500">
                {BRAND_CONFIG.contactEmail} · {BRAND_CONFIG.location}
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Sơ đồ trang
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                {MAIN_NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.sectionId, item.id)}
                      className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Dịch vụ &amp; Nền tảng
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li>
                  <a
                    href={SOCIAL_LINKS.tradingPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
                  >
                    <span>Stock Wolf Trading Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C7A6D9]" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCoachingModal}
                    className="text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Đăng ký Coaching 1-1 Thực chiến
                  </button>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.substack.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
                  >
                    <span>Thư phân tích hàng tuần trên Substack</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C7A6D9]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Institutional Disclaimer & Copyright */}
          <div className="pt-8 space-y-4">
            <div className="p-4 bg-[#121215] border border-zinc-800/90 text-[11.5px] leading-relaxed text-zinc-400">
              <span className="font-bold text-zinc-200 uppercase tracking-wide mr-1.5">
                Tuyên bố miễn trừ trách nhiệm đầu tư (Disclaimer):
              </span>
              Toàn bộ bài phân tích vĩ mô, báo cáo định giá cổ phiếu, video và tài liệu đào tạo trên nền tảng{' '}
              <strong className="text-zinc-200">STOCK WOLF — Sói Già Chứng Khoán</strong> chỉ nhằm mục đích cung cấp thông tin tham khảo và chia sẻ góc nhìn nghiên cứu cá nhân, không cấu thành lời khuyên chào mua, chào bán hay cam kết lợi nhuận đối với bất kỳ loại chứng khoán nào. Thị trường tài chính luôn tiềm ẩn rủi ro; nhà đầu tư tự chịu trách nhiệm hoàn toàn trước mọi quyết định giải ngân và quản trị vốn của mình.
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-zinc-500">
              <span>
                © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.brandName} ({BRAND_CONFIG.siteTitle}). Bảo lưu mọi quyền.
              </span>
              <span>Cấu hình liên kết hệ sinh thái tập trung tại src/config.ts</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
