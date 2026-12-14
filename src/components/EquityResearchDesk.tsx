import { ArrowRight, BarChart3 } from 'lucide-react';
import {
  ARTICLES,
  RESEARCH_CATEGORIES,
  STOCK_PROFILES,
  type ResearchCategory,
} from '../data/mockData';
import { EditorialGraphic } from './EditorialGraphics';

interface EquityResearchDeskProps {
  activeCategory: ResearchCategory;
  onCategoryChange: (category: ResearchCategory) => void;
  onOpenArticle: (articleId: string) => void;
  onSelectTicker: (ticker: string) => void;
}

export function EquityResearchDesk({
  activeCategory,
  onCategoryChange,
  onOpenArticle,
  onSelectTicker,
}: EquityResearchDeskProps) {
  // Include research-desk, secondary, featured, and macro-feed articles (exclude academy lessons)
  const researchPool = ARTICLES.filter((a) => a.placement !== 'academy');
  const filteredArticles =
    activeCategory === 'Tất cả'
      ? researchPool
      : researchPool.filter((a) => a.category === activeCategory);

  const trackedTickers = Object.keys(STOCK_PROFILES);

  return (
    <section
      id="equity-research"
      aria-label="Khu vực Phân tích Cổ phiếu"
      className="bg-[#F4F5F7] border-b border-[#E2E4E8]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b-2 border-[#0A0A0A]">
          <div>
            <div className="text-[12px] font-bold tracking-wider uppercase text-[#5B376B]">
              Equity Research Desk
            </div>
            <h2 className="mt-1 font-serif text-[26px] sm:text-[32px] font-black tracking-tight text-[#0A0A0A]">
              Phân tích Cổ phiếu &amp; Báo cáo Chuyên sâu
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 max-w-2xl">
              Luận điểm đầu tư độc lập, mô hình định giá doanh nghiệp và chiến lược phân bổ danh mục theo từng chu kỳ thị trường.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Lọc bài phân tích theo chuyên mục"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {RESEARCH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#5B376B] text-white border-[#5B376B]'
                      : 'bg-white text-zinc-700 border-[#E2E4E8] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Institutional Watchlist Ticker Strip — Click for Instant Stock Snapshot */}
        <div className="py-4 border-b border-[#E2E4E8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700">
            <BarChart3 className="w-4 h-4 text-[#5B376B]" />
            <span>Tra nhanh Hồ sơ Định giá:</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {trackedTickers.map((ticker) => {
              const profile = STOCK_PROFILES[ticker];
              return (
                <button
                  key={ticker}
                  type="button"
                  onClick={() => onSelectTicker(ticker)}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-white border border-[#E2E4E8] hover:border-[#0A0A0A] rounded-sm transition-colors text-xs whitespace-nowrap shrink-0 cursor-pointer group"
                >
                  <span className="font-mono font-bold">[{ticker}]</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500 group-hover:text-zinc-300">
                    {profile.referencePrice}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="py-12 text-center bg-white border border-[#E2E4E8] mt-6">
            <p className="text-sm text-zinc-600">
              Chưa có bài viết trong chuyên mục này.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('Tất cả')}
              className="mt-3 text-xs font-semibold text-[#5B376B] underline underline-offset-4 cursor-pointer"
            >
              Xem toàn bộ báo cáo
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#E2E4E8] hover:border-[#5B376B] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E4E8]">
                      <EditorialGraphic
                        variant={article.graphic}
                        compact
                        className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>

                  <div className="p-5 pb-4">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-2 text-[11.5px] text-zinc-500 mb-2">
                      <span className="font-bold text-[#5B376B]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{article.timestampShort}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <h3 className="font-serif text-[18px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors">
                        {article.title}
                      </h3>
                    </button>

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-600 line-clamp-3">
                      {article.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Stock Tickers + Author + Read Action */}
                <div className="px-5 py-3.5 border-t border-[#E2E4E8] flex items-center justify-between gap-2 bg-[#FAFAFB]">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {article.tickers.map((ticker) => (
                      <button
                        key={ticker}
                        type="button"
                        onClick={() => onSelectTicker(ticker)}
                        className="font-mono text-[11.5px] font-bold px-2 py-0.5 bg-white hover:bg-[#5B376B] text-[#0A0A0A] hover:text-white border border-[#E2E4E8] hover:border-[#5B376B] rounded-sm transition-colors cursor-pointer"
                        title={`Xem nhanh định giá ${ticker}`}
                      >
                        [{ticker}]
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11.5px] text-zinc-500 hidden sm:inline">
                      {article.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A0A0A] group-hover:text-[#5B376B] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Đọc bài</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
