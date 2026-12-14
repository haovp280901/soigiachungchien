/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AcademySection } from './components/AcademySection';
import { ArticleReaderView } from './components/ArticleReaderView';
import { EcosystemFooter } from './components/EcosystemFooter';
import { EquityResearchDesk } from './components/EquityResearchDesk';
import { Header } from './components/Header';
import { HeroEditorial } from './components/HeroEditorial';
import {
  CoachingModal,
  MediaPreviewModal,
  SearchModal,
  StockSnapshotDrawer,
} from './components/Overlays';
import {
  ARTICLES,
  type MediaItem,
  type ResearchCategory,
} from './data/mockData';

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeCategory, setActiveCategory] =
    useState<ResearchCategory>('Tất cả');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [activeTicker, setActiveTicker] = useState<string | null>(null);
  const [activeMediaItem, setActiveMediaItem] = useState<MediaItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCoachingOpen, setIsCoachingOpen] = useState<boolean>(false);

  const newsletterInputRef = useRef<HTMLInputElement | null>(null);

  const activeArticle = activeArticleId
    ? ARTICLES.find((a) => a.id === activeArticleId) || null
    : null;

  // Keyboard shortcut: Cmd/Ctrl + K opens global search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (sectionId: string, navId: string) => {
    setActiveNav(navId);

    if (activeArticleId) {
      setActiveArticleId(null);
      window.setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFocusNewsletter = () => {
    if (activeArticleId) {
      setActiveArticleId(null);
      window.setTimeout(() => {
        newsletterInputRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        newsletterInputRef.current?.focus();
      }, 80);
      return;
    }

    newsletterInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    newsletterInputRef.current?.focus();
  };

  const handleOpenArticle = (articleId: string) => {
    setActiveArticleId(articleId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onFocusNewsletter={handleFocusNewsletter}
        onOpenArticle={handleOpenArticle}
      />

      <main className="flex-1">
        {activeArticle ? (
          <ArticleReaderView
            article={activeArticle}
            onClose={() => setActiveArticleId(null)}
            onOpenArticle={handleOpenArticle}
            onSelectTicker={(ticker) => setActiveTicker(ticker)}
            onOpenCoachingModal={() => setIsCoachingOpen(true)}
          />
        ) : (
          <>
            <HeroEditorial
              onOpenArticle={handleOpenArticle}
              onSelectTicker={(ticker) => setActiveTicker(ticker)}
              onOpenMedia={(item) => setActiveMediaItem(item)}
              newsletterInputRef={newsletterInputRef}
            />

            <EquityResearchDesk
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onOpenArticle={handleOpenArticle}
              onSelectTicker={(ticker) => setActiveTicker(ticker)}
            />

            <AcademySection
              onOpenArticle={handleOpenArticle}
              onOpenCoachingModal={() => setIsCoachingOpen(true)}
            />
          </>
        )}
      </main>

      <EcosystemFooter
        onNavigate={handleNavigate}
        onOpenCoachingModal={() => setIsCoachingOpen(true)}
      />

      {/* Interactive Overlays & Drawers */}
      <StockSnapshotDrawer
        ticker={activeTicker}
        onClose={() => setActiveTicker(null)}
        onOpenArticle={handleOpenArticle}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenArticle={handleOpenArticle}
        onSelectTicker={(ticker) => setActiveTicker(ticker)}
      />

      <CoachingModal
        isOpen={isCoachingOpen}
        onClose={() => setIsCoachingOpen(false)}
      />

      <MediaPreviewModal
        item={activeMediaItem}
        onClose={() => setActiveMediaItem(null)}
      />
    </div>
  );
}
