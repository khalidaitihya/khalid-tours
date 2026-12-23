import { useEffect, useMemo, useState } from 'react';
import { AdminInquiriesPage } from './components/AdminInquiriesPage';
import { BlogPostPage } from './components/BlogPostPage';
import { BlogSection } from './components/BlogSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RegionalCraftSection } from './components/RegionalCraftSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CategoryFilter, TourCatalog } from './components/TourCatalog';
import { TourDetailPage } from './components/TourDetailPage';
import {
  BLOG_POSTS,
  findBlogPostBySlug,
  getBlogIndexPath,
  getBlogPostUrlPath,
} from './data/blogPosts';
import {
  findTourBySlug,
  getTourUrlPath,
  MOMO_TOURS,
} from './data/momoTours';
import { BlogPost, Language, MomoTour } from './types/tour';
import { updateDocumentSeo } from './utils/seo';

interface ParsedRoute {
  lang: Language;
  tour: MomoTour | null;
  post: BlogPost | null;
  isBlogIndex: boolean;
  isAdmin: boolean;
}

function parseLocationRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/admin' || clean === '/en/admin') {
    return {
      lang: 'en',
      tour: null,
      post: null,
      isBlogIndex: false,
      isAdmin: true,
    };
  }
  if (clean === '/fr/admin') {
    return {
      lang: 'fr',
      tour: null,
      post: null,
      isBlogIndex: false,
      isAdmin: true,
    };
  }
  if (clean.startsWith('/fr/circuits/')) {
    const slug = clean.replace('/fr/circuits/', '');
    return {
      lang: 'fr',
      tour: findTourBySlug(slug) || null,
      post: null,
      isBlogIndex: false,
      isAdmin: false,
    };
  }
  if (clean.startsWith('/en/tours/')) {
    const slug = clean.replace('/en/tours/', '');
    return {
      lang: 'en',
      tour: findTourBySlug(slug) || null,
      post: null,
      isBlogIndex: false,
      isAdmin: false,
    };
  }
  if (clean.startsWith('/fr/blog/')) {
    const slug = clean.replace('/fr/blog/', '');
    const post = findBlogPostBySlug(slug) || null;
    return {
      lang: 'fr',
      tour: null,
      post,
      isBlogIndex: !post,
      isAdmin: false,
    };
  }
  if (clean.startsWith('/en/blog/')) {
    const slug = clean.replace('/en/blog/', '');
    const post = findBlogPostBySlug(slug) || null;
    return {
      lang: 'en',
      tour: null,
      post,
      isBlogIndex: !post,
      isAdmin: false,
    };
  }
  if (clean === '/fr/blog') {
    return {
      lang: 'fr',
      tour: null,
      post: null,
      isBlogIndex: true,
      isAdmin: false,
    };
  }
  if (clean === '/en/blog') {
    return {
      lang: 'en',
      tour: null,
      post: null,
      isBlogIndex: true,
      isAdmin: false,
    };
  }
  if (clean === '/fr') {
    return {
      lang: 'fr',
      tour: null,
      post: null,
      isBlogIndex: false,
      isAdmin: false,
    };
  }
  return {
    lang: 'en',
    tour: null,
    post: null,
    isBlogIndex: false,
    isAdmin: false,
  };
}

const KNOWN_ROOT_SEGMENTS = new Set(['en', 'fr', 'admin']);

function shouldUseHashRouting(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.protocol === 'file:') return true;
  if (window.location.hostname.endsWith('github.io')) return true;
  const firstSegment = window.location.pathname
    .replace(/\/index\.html$/i, '')
    .split('/')
    .filter(Boolean)[0];
  return Boolean(firstSegment && !KNOWN_ROOT_SEGMENTS.has(firstSegment));
}

function getCurrentRoutePath(): string {
  if (typeof window === 'undefined') return '/';
  const hashRoute = window.location.hash.replace(/^#/, '');
  if (hashRoute.startsWith('/')) {
    return hashRoute;
  }
  if (shouldUseHashRouting()) {
    return '/';
  }
  return window.location.pathname.replace(/\/index\.html$/i, '') || '/';
}

function pushAppRoute(nextPath: string) {
  if (typeof window === 'undefined') return;
  if (shouldUseHashRouting()) {
    const nextHash = `#${nextPath}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextPath;
    }
    return;
  }
  if (window.location.pathname !== nextPath) {
    window.history.pushState({}, '', nextPath);
  }
}

function MomoMoroccoApp() {
  const initialRoute = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseLocationRoute(getCurrentRoutePath())
        : {
            lang: 'en' as Language,
            tour: null,
            post: null,
            isBlogIndex: false,
            isAdmin: false,
          },
    []
  );

  const [lang, setLang] = useState<Language>(initialRoute.lang);
  const [activeTour, setActiveTour] = useState<MomoTour | null>(initialRoute.tour);
  const [activePost, setActivePost] = useState<BlogPost | null>(initialRoute.post);
  const [isBlogIndex, setIsBlogIndex] = useState<boolean>(initialRoute.isBlogIndex);
  const [isAdmin, setIsAdmin] = useState<boolean>(initialRoute.isAdmin);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    updateDocumentSeo(lang, activeTour, activePost, isBlogIndex);
  }, [lang, activeTour, activePost, isBlogIndex]);

  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseLocationRoute(getCurrentRoutePath());
      setLang(parsed.lang);
      setActiveTour(parsed.tour);
      setActivePost(parsed.post);
      setIsBlogIndex(parsed.isBlogIndex);
      setIsAdmin(parsed.isAdmin);
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToTour = (tour: MomoTour, targetLang = lang) => {
    setActiveTour(tour);
    setActivePost(null);
    setIsBlogIndex(false);
    setIsAdmin(false);
    pushAppRoute(getTourUrlPath(tour, targetLang));
  };

  const navigateToBlogIndex = (targetLang = lang) => {
    setActiveTour(null);
    setActivePost(null);
    setIsBlogIndex(true);
    setIsAdmin(false);
    pushAppRoute(getBlogIndexPath(targetLang));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlogPost = (post: BlogPost, targetLang = lang) => {
    setActiveTour(null);
    setActivePost(post);
    setIsBlogIndex(false);
    setIsAdmin(false);
    pushAppRoute(getBlogPostUrlPath(post, targetLang));
  };

  const navigateToAdmin = (targetLang = lang) => {
    setActiveTour(null);
    setActivePost(null);
    setIsBlogIndex(false);
    setIsAdmin(true);
    pushAppRoute(targetLang === 'fr' ? '/fr/admin' : '/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionId?: string, targetLang = lang) => {
    setActiveTour(null);
    setActivePost(null);
    setIsBlogIndex(false);
    setIsAdmin(false);
    pushAppRoute(targetLang === 'fr' ? '/fr' : '/en');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleLanguage = () => {
    const nextLang: Language = lang === 'en' ? 'fr' : 'en';
    setLang(nextLang);
    if (activeTour) {
      pushAppRoute(getTourUrlPath(activeTour, nextLang));
    } else if (activePost) {
      pushAppRoute(getBlogPostUrlPath(activePost, nextLang));
    } else if (isBlogIndex) {
      pushAppRoute(getBlogIndexPath(nextLang));
    } else if (isAdmin) {
      pushAppRoute(nextLang === 'fr' ? '/fr/admin' : '/admin');
    } else {
      pushAppRoute(nextLang === 'fr' ? '/fr' : '/en');
    }
  };

  const handleSelectRegion = (cityQuery: string) => {
    setActiveTour(null);
    setActivePost(null);
    setIsBlogIndex(false);
    setIsAdmin(false);
    setCategory('all');
    setSearchQuery(cityQuery);
    pushAppRoute(lang === 'fr' ? '/fr' : '/en');
    window.setTimeout(() => {
      const el = document.getElementById('experiences');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  // Hero featured tour is Product #12 (3 Days / 2 Nights Sahara Desert Tour)
  const heroSaharaTour = MOMO_TOURS[11];

  const relatedTours = useMemo(() => {
    if (!activeTour) return [];
    const sameCategory = MOMO_TOURS.filter(
      (t) => t.id !== activeTour.id && t.category === activeTour.category
    );
    const others = MOMO_TOURS.filter(
      (t) => t.id !== activeTour.id && t.category !== activeTour.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [activeTour]);

  const blogRelatedTours = useMemo(() => {
    if (!activePost) return [];
    return activePost.relatedTourIds
      .map((id) => MOMO_TOURS.find((tour) => tour.id === id))
      .filter((tour): tour is MomoTour => Boolean(tour));
  }, [activePost]);

  const moreBlogPosts = useMemo(() => {
    if (!activePost) return [];
    return BLOG_POSTS.filter((p) => p.id !== activePost.id).slice(0, 2);
  }, [activePost]);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950">
      <Header
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        onNavigateHome={(sectionId) => navigateHome(sectionId)}
        onOpenBlog={() => navigateToBlogIndex()}
      />

      <main className="flex-1">
        {isAdmin ? (
          <AdminInquiriesPage
            lang={lang}
            onBackHome={() => navigateHome()}
          />
        ) : activeTour ? (
          <TourDetailPage
            lang={lang}
            tour={activeTour}
            relatedTours={relatedTours}
            onBack={() => navigateHome('experiences')}
            onSelectTour={(tour) => navigateToTour(tour)}
          />
        ) : activePost ? (
          <BlogPostPage
            lang={lang}
            post={activePost}
            relatedTours={blogRelatedTours}
            morePosts={moreBlogPosts}
            onBackToBlog={() => navigateToBlogIndex()}
            onSelectTour={(tour) => navigateToTour(tour)}
            onSelectPost={(post) => navigateToBlogPost(post)}
          />
        ) : isBlogIndex ? (
          <BlogSection
            lang={lang}
            variant="page"
            onSelectPost={(post) => navigateToBlogPost(post)}
            onBackHome={() => navigateHome()}
          />
        ) : (
          <>
            <HeroSection
              lang={lang}
              featuredTour={heroSaharaTour}
              onExploreClick={() => {
                const el = document.getElementById('experiences');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSelectTour={(tour) => navigateToTour(tour)}
            />

            <TourCatalog
              lang={lang}
              tours={MOMO_TOURS}
              category={category}
              searchQuery={searchQuery}
              onCategoryChange={setCategory}
              onSearchQueryChange={setSearchQuery}
              onSelectTour={(tour) => navigateToTour(tour)}
            />

            <RegionalCraftSection
              lang={lang}
              onSelectRegion={handleSelectRegion}
            />

            <ReviewsSection
              lang={lang}
              onSelectTour={(tour) => navigateToTour(tour)}
            />

            <FaqSection lang={lang} />

            <BlogSection
              lang={lang}
              variant="section"
              onSelectPost={(post) => navigateToBlogPost(post)}
              onOpenBlogIndex={() => navigateToBlogIndex()}
            />
          </>
        )}
      </main>

      <Footer
        lang={lang}
        onNavigateHome={(sectionId) => navigateHome(sectionId)}
        onOpenBlog={() => navigateToBlogIndex()}
        onOpenAdmin={() => navigateToAdmin()}
        onToggleLanguage={handleToggleLanguage}
      />

      {!isAdmin && (
        <FloatingWhatsAppButton lang={lang} activeTour={activeTour} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MomoMoroccoApp />
    </ErrorBoundary>
  );
}
