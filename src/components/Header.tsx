import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Mail,
  Menu,
  MessageCircle,
  PlaySquare,
  Search,
  Share2,
  Video,
  X,
} from 'lucide-react';
import { BRAND_CONFIG, MAIN_NAV_ITEMS, SOCIAL_LINKS } from '../config';
import { MARKET_TICKERS, type MarketTickerItem } from '../data/mockData';

interface HeaderProps {
  activeNav: string;
  onNavigate: (sectionId: string, navId: string) => void;
  onOpenSearch: () => void;
  onFocusNewsletter: () => void;
  onOpenArticle: (articleId: string) => void;
}

export function Header({
  activeNav,
  onNavigate,
  onOpenSearch,
  onFocusNewsletter,
  onOpenArticle,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTicker, setSelectedTicker] = useState<MarketTickerItem | null>(null);

  const handleNavClick = (sectionId: string, navId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId, navId);
  };

  return (
    <div id="top" className="w-full">
      {/* A. Top Utility Bar — Pure Black #000000 */}
      <div className="bg-black text-zinc-300 border-b border-zinc-800/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[12px]">
          <div className="flex items-center gap-1 sm:gap-3 overflow-x-auto no-scrollbar py-1">
            <a
              href={SOCIAL_LINKS.zaloCommunity.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#A782BA]" />
              <span>Zalo Community</span>
            </a>
            <span className="text-zinc-700 select-none" aria-hidden="true">|</span>
            <a
              href={SOCIAL_LINKS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5 text-zinc-400" />
              <span>Facebook</span>
            </a>
            <span className="text-zinc-700 select-none" aria-hidden="true">|</span>
            <a
              href={SOCIAL_LINKS.substack.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 text-zinc-400" />
              <span>Substack</span>
            </a>
            <span className="text-zinc-700 select-none hidden sm:inline" aria-hidden="true">|</span>
            <a
              href={SOCIAL_LINKS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <PlaySquare className="w-3.5 h-3.5 text-zinc-400" />
              <span>YouTube</span>
            </a>
            <span className="text-zinc-700 select-none hidden md:inline" aria-hidden="true">|</span>
            <a
              href={SOCIAL_LINKS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Video className="w-3.5 h-3.5 text-zinc-400" />
              <span>TikTok</span>
            </a>
          </div>

          <a
            href={SOCIAL_LINKS.tradingPlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#5B376B] hover:bg-[#482A55] text-white font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Stock Wolf Trading Platform</span>
            <span className="xs:hidden">Web Trading</span>
          </a>
        </div>
      </div>

      {/* B. Main Navigation Header — Obsidian Black #0A0A0A (Sticky) */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A] text-white border-b border-zinc-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Logo Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('top', 'home')}
            className="flex items-center gap-3 text-left group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B376B] rounded-sm"
            aria-label="STOCK WOLF — Sói Già Chứng Khoán Trang chủ"
          >
            <span className="w-10 h-10 bg-white rounded-sm p-0.5 flex items-center justify-center shrink-0 overflow-hidden border border-zinc-700/60">
              <img
                src={BRAND_CONFIG.logoSrc}
                alt="Logo STOCK WOLF"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[18px] font-extrabold tracking-tight text-white whitespace-nowrap">
                {BRAND_CONFIG.brandName}
              </span>
              <span className="text-[11px] font-medium text-zinc-400 tracking-wide mt-0.5 whitespace-nowrap">
                {BRAND_CONFIG.siteTitle}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-zinc-300"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.sectionId, item.id)}
                  className={`relative py-5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                      isActive ? 'bg-[#5B376B] opacity-100' : 'bg-white/40 opacity-0 hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Tìm kiếm bài phân tích và mã cổ phiếu"
              className="inline-flex items-center justify-center gap-2 h-9 px-2.5 sm:px-3 text-zinc-300 hover:text-white hover:bg-zinc-900 border border-zinc-800 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline text-xs text-zinc-400">Tìm mã, bài viết...</span>
            </button>

            <button
              type="button"
              onClick={onFocusNewsletter}
              className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-zinc-200 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#A782BA]" />
              <span>Đăng ký bản tin</span>
            </button>

            <a
              href={SOCIAL_LINKS.tradingPlatform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 text-xs font-semibold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Vào Web Trading</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-zinc-200 hover:text-white hover:bg-zinc-900 rounded-sm transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0A0A0A] border-t border-zinc-800 px-4 sm:px-6 py-4 space-y-4">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {MAIN_NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.sectionId, item.id)}
                    className={`text-left px-3 py-2.5 rounded-sm text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#5B376B] text-white'
                        : 'bg-zinc-900/70 text-zinc-200 hover:bg-zinc-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onFocusNewsletter();
                }}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold text-zinc-100 border border-zinc-700 rounded-sm"
              >
                <Mail className="w-3.5 h-3.5 text-[#A782BA]" />
                <span>Đăng ký Substack</span>
              </button>
              <a
                href={SOCIAL_LINKS.tradingPlatform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm"
              >
                <span>Vào Web Trading</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* C. Live Market Ticker Bar — Bloomberg Dark Pills on Crisp White Strip */}
      <div className="bg-white border-b border-[#E2E4E8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold tracking-wider uppercase text-zinc-500 whitespace-nowrap shrink-0 pr-2 border-r border-[#E2E4E8]">
              Thị trường
            </span>

            {MARKET_TICKERS.map((item) => {
              const isSelected = selectedTicker?.id === item.id;
              const isUp = item.direction === 'up';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSelectedTicker((prev) => (prev?.id === item.id ? null : item))
                  }
                  className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-[#141414] hover:bg-[#1E1E22] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected ? 'border-[#5B376B] ring-1 ring-[#5B376B]' : 'border-transparent'
                  }`}
                >
                  <span className="text-[11.5px] font-bold tracking-wide text-zinc-200">
                    {item.symbol}
                  </span>
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-white">
                    {item.price}
                  </span>
                  <span
                    className={`font-mono text-[11.5px] font-semibold tabular-nums ${
                      isUp ? 'text-[#00B87C]' : 'text-[#F05246]'
                    }`}
                  >
                    {isUp ? '▲' : '▼'} {item.changePercent}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expandable Institutional Market Note on Ticker Click */}
          {selectedTicker && (
            <div className="mt-2.5 pt-2.5 border-t border-[#E2E4E8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-[#F4F5F7] px-3.5 py-2.5 rounded-sm">
              <div className="flex flex-wrap items-center gap-2 text-zinc-700">
                <span className="font-mono font-bold text-[#0A0A0A]">
                  {selectedTicker.symbol} ({selectedTicker.price}
                  {selectedTicker.unit ? ` ${selectedTicker.unit}` : ''})
                </span>
                <span className="text-zinc-400" aria-hidden="true">·</span>
                <span>{selectedTicker.note}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {selectedTicker.relatedArticleId && (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(selectedTicker.relatedArticleId!)}
                    className="font-semibold text-[#5B376B] hover:text-[#482A55] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    Đọc phân tích liên quan
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedTicker(null)}
                  className="text-zinc-500 hover:text-zinc-900 cursor-pointer"
                  aria-label="Đóng ghi chú chỉ số"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
