import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  List,
  MessageCircle,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../config';
import { ARTICLES, type Article } from '../data/mockData';
import { EditorialGraphic } from './EditorialGraphics';

interface ArticleReaderViewProps {
  article: Article;
  onClose: () => void;
  onOpenArticle: (articleId: string) => void;
  onSelectTicker: (ticker: string) => void;
  onOpenCoachingModal: () => void;
}

export function ArticleReaderView({
  article,
  onClose,
  onOpenArticle,
  onSelectTicker,
  onOpenCoachingModal,
}: ArticleReaderViewProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/#${article.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback silent success if clipboard API is restricted in iframe
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const relatedArticles = ARTICLES.filter(
    (a) =>
      a.id !== article.id &&
      (a.category === article.category ||
        a.tickers.some((t) => article.tickers.includes(t)))
  ).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      {/* Top Horizontal Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[3px] bg-[#E2E4E8] z-30"
      >
        <div
          className="h-full bg-[#5B376B] transition-[width] duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Article Action Sub-bar */}
      <div className="bg-[#F4F5F7] border-b border-[#E2E4E8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:text-[#5B376B] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại cổng tin STOCK WOLF</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-white border border-[#E2E4E8] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00875A]" />
                  <span>Đã sao chép liên kết</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sao chép liên kết</span>
                </>
              )}
            </button>

            <a
              href={SOCIAL_LINKS.zaloCommunity.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Thảo luận qua Zalo</span>
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Article Header & Two-Column Reading Canvas */}
      <article className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Title Block */}
        <header className="max-w-3xl pb-8 border-b border-[#E2E4E8]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span className="font-bold uppercase tracking-wider text-[#5B376B]">
              {article.macroTag || article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-3 font-serif text-[28px] sm:text-[38px] font-black leading-[1.18] tracking-tight text-[#0A0A0A]">
            {article.title}
          </h1>

          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-600">
            {article.subtitle}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E2E4E8] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs">
              <div className="font-bold text-[#0A0A0A]">{article.author}</div>
              <div className="text-zinc-500 mt-0.5">{article.authorRole}</div>
            </div>

            {article.tickers.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Mã liên quan:
                </span>
                {article.tickers.map((ticker) => (
                  <button
                    key={ticker}
                    type="button"
                    onClick={() => onSelectTicker(ticker)}
                    className="font-mono text-xs font-bold px-2.5 py-1 bg-[#F4F5F7] hover:bg-[#5B376B] text-[#0A0A0A] hover:text-white border border-[#E2E4E8] hover:border-[#5B376B] rounded-sm transition-colors cursor-pointer"
                  >
                    [{ticker}]
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Main Asymmetric Reading Grid: Sticky TOC (Left 3 cols) + Long-Form Essay (Right 9 cols) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Table of Contents & Quick Action Rail */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="p-4 bg-[#F4F5F7] border border-[#E2E4E8]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] pb-3 border-b border-[#E2E4E8]">
                  <List className="w-4 h-4 text-[#5B376B]" />
                  <span>Mục lục bài viết</span>
                </div>
                <nav className="mt-3 space-y-2.5">
                  <a
                    href="#key-takeaways"
                    className="block text-xs font-semibold text-zinc-700 hover:text-[#5B376B] transition-colors"
                  >
                    Tóm tắt luận điểm chính
                  </a>
                  {article.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-xs text-zinc-600 hover:text-[#5B376B] leading-snug transition-colors"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-4 bg-[#0A0A0A] text-white border border-zinc-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#C7A6D9]">
                  Áp dụng vào danh mục
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  Cần rà soát lại tỷ trọng cổ phiếu theo góc nhìn vĩ mô mới nhất cùng Mentor?
                </p>
                <button
                  type="button"
                  onClick={onOpenCoachingModal}
                  className="mt-3.5 w-full h-9 px-3 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors cursor-pointer"
                >
                  Đặt lịch Coaching 1-1
                </button>
              </div>
            </div>
          </aside>

          {/* Main Prose Body */}
          <div className="lg:col-span-9 order-1 lg:order-2 max-w-[740px]">
            {/* Editorial Visual + Institutional Figure Caption */}
            <figure className="mb-8">
              <div className="aspect-[16/9] w-full overflow-hidden border border-[#E2E4E8]">
                <EditorialGraphic variant={article.graphic} className="w-full h-full" />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-zinc-500 leading-relaxed">
                {article.graphicCaption}
              </figcaption>
            </figure>

            {/* Executive Summary / Key Takeaways */}
            <section
              id="key-takeaways"
              className="mb-10 p-6 bg-[#F4F5F7] border border-[#E2E4E8] scroll-mt-24"
            >
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5B376B]">
                Tóm tắt Luận điểm Trọng tâm
              </h2>
              <ul className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed text-[#111111]">
                {article.keyTakeaways.map((point, index) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#5B376B] mt-1 shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Article Sections */}
            <div className="space-y-10">
              {article.sections.map((section, sectionIdx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-5"
                >
                  <h2 className="font-serif text-[22px] sm:text-[25px] font-bold leading-snug text-[#0A0A0A]">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={paragraph}
                      className={`text-[16px] leading-[1.8] text-zinc-800 ${
                        sectionIdx === 0 && pIdx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Purple-framed Institutional Blockquote (per user brief) */}
                  {section.blockquote && (
                    <blockquote className="my-8 p-6 sm:p-7 bg-[#F6F1F8] border-y border-[#5B376B]/30 border-l-4 border-l-[#5B376B]">
                      <p className="font-serif italic text-[18px] sm:text-[20px] leading-relaxed text-[#1A1021]">
                        “{section.blockquote.quote}”
                      </p>
                      <footer className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#5B376B]">
                        — {section.blockquote.attribution}
                      </footer>
                    </blockquote>
                  )}

                  {/* Financial Data Table */}
                  {section.dataTable && (
                    <div className="my-8 border border-[#E2E4E8] overflow-hidden">
                      <div className="px-4 py-3 bg-[#0A0A0A] text-white text-xs font-bold">
                        {section.dataTable.caption}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                          <thead>
                            <tr className="bg-[#F4F5F7] border-b border-[#E2E4E8] text-zinc-700">
                              {section.dataTable.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-4 py-3 font-bold whitespace-nowrap"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2E4E8] bg-white">
                            {section.dataTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#FAFAFB]">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3 ${
                                      cIdx === 0
                                        ? 'font-semibold text-[#0A0A0A]'
                                        : 'font-mono tabular-nums text-zinc-700'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Bottom Discussion & Trading Conversion Bar */}
            <div className="mt-12 pt-8 border-t-2 border-[#0A0A0A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0A0A0A]">
                  Tiếp tục thảo luận luận điểm này cùng Sói Già
                </h3>
                <p className="mt-1 text-xs text-zinc-600">
                  Đặt câu hỏi trực tiếp trong Room Zalo Community hoặc theo dõi bảng giá tại Web Trading.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={SOCIAL_LINKS.zaloCommunity.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 text-xs font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Thảo luận trên Zalo</span>
                </a>
                <a
                  href={SOCIAL_LINKS.tradingPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 text-xs font-bold text-[#0A0A0A] bg-white hover:bg-[#F4F5F7] border border-[#0A0A0A] rounded-sm transition-colors"
                >
                  <span>Mở Web Trading</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Research Reports */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#E2E4E8]">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] mb-6">
              Bài phân tích liên quan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenArticle(rel.id)}
                  className="text-left p-5 bg-[#F4F5F7] hover:bg-[#ECEEF2] border border-[#E2E4E8] transition-colors flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#5B376B]">
                      {rel.category} · {rel.readTime}
                    </div>
                    <h3 className="mt-2 font-serif text-[16px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#5B376B]">
                      {rel.title}
                    </h3>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0A0A0A]">
                    <span>Đọc bài</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
