import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Play,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../config';
import { ARTICLES, MEDIA_ITEMS, type Article, type MediaItem } from '../data/mockData';
import { EditorialGraphic } from './EditorialGraphics';

interface HeroEditorialProps {
  onOpenArticle: (articleId: string) => void;
  onSelectTicker: (ticker: string) => void;
  onOpenMedia: (item: MediaItem) => void;
  newsletterInputRef: React.RefObject<HTMLInputElement | null>;
}

export function HeroEditorial({
  onOpenArticle,
  onSelectTicker,
  onOpenMedia,
  newsletterInputRef,
}: HeroEditorialProps) {
  const macroFeed = ARTICLES.filter((a) => a.placement === 'macro-feed');
  const featured = ARTICLES.find((a) => a.placement === 'featured') as Article;
  const secondaryFeatures = ARTICLES.filter((a) => a.placement === 'secondary');

  const youtubeVideo = MEDIA_ITEMS.find((m) => m.platform === 'YouTube')!;
  const tiktokShort = MEDIA_ITEMS.find((m) => m.platform === 'TikTok')!;

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string>(() => {
    try {
      return localStorage.getItem('stockwolf_substack_email') || '';
    } catch {
      return '';
    }
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setEmailError('');
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem('stockwolf_substack_email', trimmed);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <section
      id="hero-editorial"
      aria-label="Tiêu điểm Phân tích Vĩ mô và Media"
      className="bg-white border-b border-[#E2E4E8]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Asymmetric 3-Column Bloomberg Broadsheet: 25% | 50% | 25% */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
          {/* LEFT COLUMN (25% / 3 cols): Góc nhìn Vĩ mô mới nhất */}
          <aside className="lg:col-span-3 lg:pr-6 lg:border-r lg:border-[#E2E4E8] order-2 lg:order-1">
            <div className="flex items-baseline justify-between pb-3 border-b-2 border-[#0A0A0A]">
              <h2 className="text-[13px] font-extrabold tracking-wider uppercase text-[#0A0A0A]">
                Góc nhìn Vĩ mô mới nhất
              </h2>
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                {macroFeed.length} bản tin
              </span>
            </div>

            <div className="divide-y divide-[#E2E4E8]">
              {macroFeed.map((item) => (
                <article key={item.id} className="py-4 first:pt-4 last:pb-0 group">
                  <div className="flex items-center gap-2 text-[11.5px] text-zinc-500 mb-1.5">
                    <span className="font-semibold text-[#5B376B]">
                      {item.macroTag || item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.timestampShort}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenArticle(item.id)}
                    className="text-left block w-full cursor-pointer"
                  >
                    <h3 className="font-serif text-[15.5px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                      {item.title}
                    </h3>
                  </button>

                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600 line-clamp-2">
                    {item.subtitle}
                  </p>

                  <div className="mt-2 flex items-center justify-between text-[11.5px] text-zinc-500">
                    <span>{item.readTime}</span>
                    {item.tickers.length > 0 && (
                      <div className="flex items-center gap-1.5">
                        {item.tickers.slice(0, 2).map((ticker) => (
                          <button
                            key={ticker}
                            type="button"
                            onClick={() => onSelectTicker(ticker)}
                            className="font-mono text-[11px] font-semibold text-[#0A0A0A] hover:text-[#5B376B] underline decoration-[#E2E4E8] hover:decoration-[#5B376B] underline-offset-2 cursor-pointer"
                          >
                            [{ticker}]
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </aside>

          {/* CENTER COLUMN (50% / 6 cols): Tiêu điểm Phân tích (Featured Deep-Dive) */}
          <div className="lg:col-span-6 lg:px-7 lg:border-r lg:border-[#E2E4E8] order-1 lg:order-2">
            {/* Lead Deep-Dive Story */}
            <article className="pb-6 border-b border-[#E2E4E8]">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-zinc-500 mb-3">
                <span className="font-bold tracking-wider uppercase text-[#5B376B]">
                  Tiêu điểm Phân tích
                </span>
                <span aria-hidden="true">·</span>
                <span>{featured.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenArticle(featured.id)}
                className="block w-full text-left group cursor-pointer"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border border-[#E2E4E8] mb-4">
                  <EditorialGraphic
                    variant={featured.graphic}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>

                <h1 className="font-serif text-[26px] sm:text-[32px] font-black leading-[1.2] tracking-tight text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                  {featured.title}
                </h1>
              </button>

              <p className="mt-3 text-[15px] leading-relaxed text-zinc-700">
                {featured.subtitle}
              </p>

              {/* Editorial Key Thesis Strip */}
              <div className="mt-4 pt-4 border-t border-[#E2E4E8] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
                  <span className="font-semibold text-[#0A0A0A]">{featured.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.authorRole}</span>
                </div>

                <div className="flex items-center gap-2">
                  {featured.tickers.map((ticker) => (
                    <button
                      key={ticker}
                      type="button"
                      onClick={() => onSelectTicker(ticker)}
                      className="font-mono text-xs font-bold px-2 py-0.5 bg-[#F4F5F7] hover:bg-[#5B376B] text-[#0A0A0A] hover:text-white border border-[#E2E4E8] hover:border-[#5B376B] rounded-sm transition-colors cursor-pointer"
                    >
                      [{ticker}]
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onOpenArticle(featured.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5B376B] hover:text-[#482A55] ml-1 whitespace-nowrap cursor-pointer"
                  >
                    <span>Đọc chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>

            {/* 2 Secondary Horizontal Feature Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {secondaryFeatures.map((article, idx) => (
                <article
                  key={article.id}
                  className={`flex flex-col justify-between group ${
                    idx === 0 ? 'sm:pr-6 sm:border-r sm:border-[#E2E4E8]' : ''
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden border border-[#E2E4E8] mb-3">
                        <EditorialGraphic
                          variant={article.graphic}
                          compact
                          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-[11.5px] text-zinc-500 mb-1.5">
                        <span className="font-semibold text-[#5B376B]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-serif text-[17px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                        {article.title}
                      </h3>
                    </button>
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 line-clamp-2">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#E2E4E8] flex items-center justify-between text-[11.5px] text-zinc-500">
                    <span>{article.author}</span>
                    <div className="flex items-center gap-1.5">
                      {article.tickers.map((ticker) => (
                        <button
                          key={ticker}
                          type="button"
                          onClick={() => onSelectTicker(ticker)}
                          className="font-mono font-bold text-[#0A0A0A] hover:text-[#5B376B] cursor-pointer"
                        >
                          [{ticker}]
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (25% / 3 cols): Stock Wolf Media & Bản tin */}
          <aside className="lg:col-span-3 lg:pl-6 order-3 flex flex-col gap-6">
            <div>
              <div className="flex items-baseline justify-between pb-3 border-b-2 border-[#0A0A0A]">
                <h2 className="text-[13px] font-extrabold tracking-wider uppercase text-[#0A0A0A]">
                  Stock Wolf Media
                </h2>
                <span className="text-[11px] font-semibold text-[#5B376B]">
                  YouTube · TikTok
                </span>
              </div>

              {/* Featured YouTube Video Block */}
              <div className="mt-4 pb-5 border-b border-[#E2E4E8]">
                <button
                  type="button"
                  onClick={() => onOpenMedia(youtubeVideo)}
                  className="group relative block w-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E2E4E8] bg-[#0A0A0A]">
                    <EditorialGraphic variant={youtubeVideo.graphic} compact className="w-full h-full opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#5B376B] group-hover:bg-[#482A55] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-2 left-2.5 font-mono text-[11px] font-semibold text-white bg-black/80 px-1.5 py-0.5">
                      YouTube · {youtubeVideo.duration}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-[15px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                    {youtubeVideo.title}
                  </h3>
                </button>
                <div className="mt-1.5 flex items-center gap-2 text-[11.5px] text-zinc-500">
                  <span>{youtubeVideo.views}</span>
                  <span aria-hidden="true">·</span>
                  <span>{youtubeVideo.publishedAt}</span>
                </div>
              </div>

              {/* Featured TikTok Short Clip Block */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onOpenMedia(tiktokShort)}
                  className="group w-full text-left flex items-start gap-3 p-3 bg-[#F4F5F7] hover:bg-[#ECEEF2] border border-[#E2E4E8] transition-colors cursor-pointer"
                >
                  <div className="relative w-16 h-22 shrink-0 overflow-hidden bg-[#0A0A0A] border border-zinc-800 flex items-center justify-center">
                    <EditorialGraphic variant={tiktokShort.graphic} compact className="w-full h-full opacity-80" />
                    <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="w-8 h-8 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center group-hover:bg-[#5B376B] group-hover:text-white transition-colors">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5B376B]">
                      <span>TikTok 60s</span>
                      <span className="text-zinc-400" aria-hidden="true">·</span>
                      <span className="font-mono text-zinc-500">{tiktokShort.duration}</span>
                    </div>
                    <h4 className="mt-1 text-[13.5px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                      {tiktokShort.title}
                    </h4>
                    <p className="mt-1 text-[11.5px] text-zinc-500">{tiktokShort.views}</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Exclusive Substack Newsletter Signup Box */}
            <div className="bg-[#F4F5F7] border border-[#E2E4E8] p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                <Mail className="w-4 h-4 text-[#5B376B]" />
                <span>Bản tin Substack độc quyền</span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">
                Nhận thư phân tích vĩ mô &amp; danh sách cổ phiếu theo dõi của Sói Già mỗi sáng Chủ Nhật.
              </p>

              {subscribedEmail ? (
                <div className="mt-3 p-3 bg-white border border-[#E2E4E8] text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-semibold text-[#00875A]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Đã ghi nhận email nhận bản tin</span>
                  </div>
                  <p className="text-zinc-600 break-all">{subscribedEmail}</p>
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={SOCIAL_LINKS.substack.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#5B376B] hover:text-[#482A55]"
                    >
                      <span>Mở trang Substack</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubscribedEmail('')}
                      className="text-zinc-500 hover:text-zinc-900 underline cursor-pointer"
                    >
                      Đổi email
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 space-y-2" noValidate>
                  <input
                    ref={newsletterInputRef}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Email nhận báo cáo của bạn..."
                    aria-label="Địa chỉ email đăng ký bản tin Substack"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#E2E4E8] focus:border-[#5B376B] focus:outline-none rounded-sm"
                  />
                  {emailError && (
                    <p className="text-xs text-[#D92D20] font-medium">{emailError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full h-10 px-4 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors cursor-pointer"
                  >
                    Đăng ký nhận bài viết qua Substack
                  </button>
                </form>
              )}
            </div>

            {/* Zalo Community Room Box */}
            <div className="bg-[#0A0A0A] text-white p-4 border border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#C7A6D9]">
                  Cộng đồng thảo luận trực tiếp
                </span>
                <MessageCircle className="w-4 h-4 text-[#C7A6D9]" />
              </div>
              <h3 className="mt-1.5 font-serif text-[16px] font-bold leading-snug">
                Room Zalo Stock Wolf Community
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-zinc-300">
                Cập nhật biến động dòng tiền trong phiên, trao đổi báo cáo ngành và hỏi đáp trực tiếp cùng cộng đồng.
              </p>
              <a
                href={SOCIAL_LINKS.zaloCommunity.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors"
              >
                <span>Tham gia Room Zalo ngay</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
