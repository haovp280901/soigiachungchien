import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Play,
  Search,
  X,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../config';
import {
  ARTICLES,
  STOCK_PROFILES,
  type MediaItem,
  type StockProfile,
} from '../data/mockData';
import { EditorialGraphic } from './EditorialGraphics';

/* ============================================================================
 * 1. STOCK SNAPSHOT DRAWER — Instant Thesis & Valuation on Ticker Click
 * ========================================================================== */
interface StockSnapshotDrawerProps {
  ticker: string | null;
  onClose: () => void;
  onOpenArticle: (articleId: string) => void;
}

export function StockSnapshotDrawer({
  ticker,
  onClose,
  onOpenArticle,
}: StockSnapshotDrawerProps) {
  useEffect(() => {
    if (!ticker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ticker, onClose]);

  if (!ticker) return null;
  const profile: StockProfile | undefined = STOCK_PROFILES[ticker];
  if (!profile) return null;

  const relatedArticles = ARTICLES.filter((a) => a.tickers.includes(ticker));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Hồ sơ định giá mã ${profile.ticker}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl border-l border-[#E2E4E8] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Dark Institutional Header */}
          <div className="bg-[#0A0A0A] text-white p-6 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#C7A6D9]">
                <span>{profile.exchange}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.sector}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.updatedAt}</span>
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <h2 className="font-mono text-3xl font-extrabold tracking-tight">
                  {profile.ticker}
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 bg-[#5B376B] text-white rounded-sm">
                  {profile.stance}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-300">{profile.companyName}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hồ sơ cổ phiếu"
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Valuation Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 border-b border-[#E2E4E8] divide-x divide-y divide-[#E2E4E8] bg-[#F4F5F7]">
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">Giá tham chiếu</div>
              <div className="mt-1 font-mono text-base font-bold tabular-nums text-[#0A0A0A]">
                {profile.referencePrice} ₫
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">Vùng định giá hợp lý</div>
              <div className="mt-1 font-mono text-base font-bold tabular-nums text-[#00875A]">
                {profile.fairValueZone}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">Tăng trưởng LNST</div>
              <div className="mt-1 font-mono text-base font-bold tabular-nums text-[#00875A]">
                {profile.netProfitGrowth}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">P/E dự phóng</div>
              <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#0A0A0A]">
                {profile.peForward}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">P/B hiện tại</div>
              <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#0A0A0A]">
                {profile.pbCurrent}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-zinc-500">Hiệu suất ROE</div>
              <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#0A0A0A]">
                {profile.roe}
              </div>
            </div>
          </div>

          {/* Thesis & Catalysts */}
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5B376B]">
                Luận điểm cốt lõi của Stock Wolf
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-800">
                {profile.thesis}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                Động lực tăng trưởng (Catalysts)
              </h3>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-zinc-700">
                {profile.catalysts.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#5B376B] font-bold mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#FDF4F3] border border-[#D92D20]/25">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#D92D20]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Rủi ro cần theo dõi</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                {profile.keyRisk}
              </p>
            </div>

            {/* Linked Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] mb-3">
                  Báo cáo phân tích có đề cập [{profile.ticker}]
                </h3>
                <div className="divide-y divide-[#E2E4E8] border border-[#E2E4E8]">
                  {relatedArticles.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenArticle(article.id);
                      }}
                      className="w-full text-left p-3.5 hover:bg-[#F4F5F7] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <div className="text-[11px] font-semibold text-[#5B376B]">
                          {article.category} · {article.readTime}
                        </div>
                        <div className="mt-0.5 font-serif text-sm font-bold text-[#0A0A0A] leading-snug">
                          {article.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-5 bg-[#F4F5F7] border-t border-[#E2E4E8] flex items-center gap-3">
          <a
            href={SOCIAL_LINKS.tradingPlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors"
          >
            <span>Xem đồ thị {profile.ticker} trên Web Trading</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. GLOBAL COMMAND SEARCH MODAL
 * ========================================================================== */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenArticle: (articleId: string) => void;
  onSelectTicker: (ticker: string) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onOpenArticle,
  onSelectTicker,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedStocks = Object.values(STOCK_PROFILES).filter(
    (s) =>
      !q ||
      s.ticker.toLowerCase().includes(q) ||
      s.companyName.toLowerCase().includes(q) ||
      s.sector.toLowerCase().includes(q)
  );
  const matchedArticles = ARTICLES.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.subtitle.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.tickers.some((t) => t.toLowerCase().includes(q))
  ).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/65 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm trên STOCK WOLF"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E2E4E8] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[#E2E4E8]">
          <Search className="w-5 h-5 text-[#5B376B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập mã cổ phiếu (MWG, HPG, SSI, FPT...) hoặc chủ đề vĩ mô..."
            className="w-full text-sm text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="p-1.5 text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {/* Matched Stock Profiles */}
          {matchedStocks.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
                Hồ sơ định giá cổ phiếu
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedStocks.map((stock) => (
                  <button
                    key={stock.ticker}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectTicker(stock.ticker);
                    }}
                    className="text-left p-3 bg-[#F4F5F7] hover:bg-[#ECEEF2] border border-[#E2E4E8] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold text-[#0A0A0A]">
                        [{stock.ticker}] · {stock.referencePrice} ₫
                      </div>
                      <div className="text-xs text-zinc-600 truncate mt-0.5">
                        {stock.companyName}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5B376B] shrink-0">
                      {stock.stance}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matched Articles */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
              Bài phân tích &amp; Giáo trình ({matchedArticles.length})
            </div>
            {matchedArticles.length === 0 ? (
              <p className="text-sm text-zinc-500 py-4 text-center">
                Không tìm thấy kết quả phù hợp với từ khóa “{query}”.
              </p>
            ) : (
              <div className="divide-y divide-[#E2E4E8] border border-[#E2E4E8]">
                {matchedArticles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArticle(article.id);
                    }}
                    className="w-full text-left p-3.5 hover:bg-[#F4F5F7] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="text-[11px] text-zinc-500">
                        <span className="font-semibold text-[#5B376B]">
                          {article.category}
                        </span>{' '}
                        · {article.readTime}
                      </div>
                      <div className="mt-0.5 font-serif text-sm font-bold text-[#0A0A0A]">
                        {article.title}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. COACHING 1-1 CONSULTATION MODAL
 * ========================================================================== */
interface CoachingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CoachingSubmission {
  fullName: string;
  contact: string;
  navRange: string;
  goal: string;
  submittedAt: string;
}

export function CoachingModal({ isOpen, onClose }: CoachingModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [navRange, setNavRange] = useState('500 triệu – 2 tỷ đồng');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const [savedSubmission, setSavedSubmission] =
    useState<CoachingSubmission | null>(() => {
      try {
        const raw = localStorage.getItem('stockwolf_coaching_lead');
        return raw ? (JSON.parse(raw) as CoachingSubmission) : null;
      } catch {
        return null;
      }
    });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) {
      setError('Vui lòng nhập đầy đủ Họ tên và Số Zalo hoặc Email liên hệ.');
      return;
    }
    setError('');
    const record: CoachingSubmission = {
      fullName: fullName.trim(),
      contact: contact.trim(),
      navRange,
      goal: goal.trim() || 'Xây dựng hệ thống đầu tư & cơ cấu danh mục',
      submittedAt: new Date().toLocaleDateString('vi-VN'),
    };
    setSavedSubmission(record);
    try {
      localStorage.setItem('stockwolf_coaching_lead', JSON.stringify(record));
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Đăng ký tư vấn lộ trình Coaching 1-1"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E2E4E8] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0A0A0A] text-white p-6 flex items-start justify-between gap-4 border-b border-zinc-800">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#C7A6D9]">
              STOCK WOLF ACADEMY · COACHING 1-1
            </div>
            <h2 className="mt-1 font-serif text-xl font-bold">
              Đăng ký tư vấn lộ trình đầu tư 1-1
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại Coaching"
            className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {savedSubmission ? (
            <div className="space-y-4">
              <div className="p-4 bg-[#F4F5F7] border border-[#00875A]/30">
                <div className="flex items-center gap-2 text-sm font-bold text-[#00875A]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Đã tiếp nhận thông tin đăng ký tư vấn</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                  Cảm ơn <strong>{savedSubmission.fullName}</strong>. Yêu cầu của bạn (quy mô danh mục{' '}
                  <span className="font-mono font-semibold">{savedSubmission.navRange}</span>) đã được ghi nhận. Bạn có thể kết nối ngay Zalo cá nhân để xếp lịch trao đổi sơ bộ trong 15 phút.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={SOCIAL_LINKS.zaloPersonalCoaching.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo xếp lịch ngay</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSavedSubmission(null);
                    setFullName('');
                    setContact('');
                    setGoal('');
                  }}
                  className="h-11 px-4 text-xs font-semibold text-zinc-700 border border-[#E2E4E8] hover:border-[#0A0A0A] rounded-sm cursor-pointer"
                >
                  Gửi lại thông tin khác
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="coaching-name"
                  className="block text-xs font-bold text-[#0A0A0A] mb-1.5"
                >
                  Họ và tên *
                </label>
                <input
                  id="coaching-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Hoàng Anh"
                  className="w-full h-10 px-3 text-sm border border-[#E2E4E8] focus:border-[#5B376B] focus:outline-none rounded-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="coaching-contact"
                  className="block text-xs font-bold text-[#0A0A0A] mb-1.5"
                >
                  Số Zalo hoặc Email liên hệ *
                </label>
                <input
                  id="coaching-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="09xx xxx xxx hoặc email@domain.com"
                  className="w-full h-10 px-3 text-sm border border-[#E2E4E8] focus:border-[#5B376B] focus:outline-none rounded-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="coaching-nav"
                  className="block text-xs font-bold text-[#0A0A0A] mb-1.5"
                >
                  Quy mô danh mục dự kiến (NAV)
                </label>
                <select
                  id="coaching-nav"
                  value={navRange}
                  onChange={(e) => setNavRange(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#E2E4E8] focus:border-[#5B376B] focus:outline-none rounded-sm"
                >
                  <option value="Dưới 500 triệu đồng">Dưới 500 triệu đồng</option>
                  <option value="500 triệu – 2 tỷ đồng">500 triệu – 2 tỷ đồng</option>
                  <option value="2 tỷ – 10 tỷ đồng">2 tỷ – 10 tỷ đồng</option>
                  <option value="Trên 10 tỷ đồng">Trên 10 tỷ đồng</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="coaching-goal"
                  className="block text-xs font-bold text-[#0A0A0A] mb-1.5"
                >
                  Vấn đề bạn muốn giải quyết ưu tiên
                </label>
                <textarea
                  id="coaching-goal"
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Ví dụ: Muốn xây hệ thống chọn cổ phiếu tăng trưởng, cơ cấu lại danh mục đang lỗ..."
                  className="w-full p-3 text-sm border border-[#E2E4E8] focus:border-[#5B376B] focus:outline-none rounded-sm resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#D92D20]">{error}</p>
              )}

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 h-11 px-4 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors cursor-pointer"
                >
                  Gửi yêu cầu tư vấn 1-1
                </button>
                <a
                  href={SOCIAL_LINKS.zaloPersonalCoaching.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#F4F5F7] rounded-sm whitespace-nowrap"
                >
                  <span>Zalo trực tiếp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. MEDIA PREVIEW MODAL (YouTube / TikTok Briefing Player)
 * ========================================================================== */
interface MediaPreviewModalProps {
  item: MediaItem | null;
  onClose: () => void;
}

export function MediaPreviewModal({ item, onClose }: MediaPreviewModalProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  useEffect(() => {
    if (!item) return;
    setActiveChapterIdx(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const externalUrl =
    item.externalUrlKey === 'youtube'
      ? SOCIAL_LINKS.youtube.url
      : SOCIAL_LINKS.tiktok.url;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem trước nội dung ${item.platform}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0A0A0A] text-white border border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="font-bold text-[#C7A6D9]">{item.platform}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="text-zinc-400">{item.duration}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="text-zinc-400">{item.views}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp xem video"
            className="p-1 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Simulated Studio Video Preview Frame */}
        <div className="relative aspect-[16/9] bg-black border-b border-zinc-800 overflow-hidden">
          <EditorialGraphic variant={item.graphic} className="w-full h-full opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-between p-5">
            <div className="self-start font-mono text-[11px] bg-black/80 border border-zinc-700 px-2.5 py-1 text-zinc-200">
              Đang xem mốc {item.chapters[activeChapterIdx]?.time} —{' '}
              {item.chapters[activeChapterIdx]?.label}
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug text-white">
                  {item.title}
                </h3>
              </div>
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Xem trọn vẹn trên {item.platform}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Summary & Clickable Chapter Breakdown */}
        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
            {item.summary}
          </p>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Các mốc nội dung chính
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {item.chapters.map((chapter, idx) => {
                const isSelected = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.time}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`text-left p-2.5 border text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#5B376B]/25 border-[#5B376B] text-white'
                        : 'bg-[#141414] border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <div className="font-mono font-bold text-[#C7A6D9]">
                      {chapter.time}
                    </div>
                    <div className="mt-0.5 leading-snug">{chapter.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
