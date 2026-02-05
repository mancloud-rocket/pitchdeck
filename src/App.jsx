import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

// Components
import { LogoMark } from './components/Logo';
import { Navigation, ProgressBar, SlideCounter, KeyboardHint } from './components/Navigation';

// Slides
import CoverSlide from './slides/01-Cover';
import IntroSlide from './slides/02-Intro';
import ProblemSlide from './slides/03-Problem';
import SolutionSlide from './slides/04-Solution';
import MarketSlide from './slides/05-Market';
import RankingSlide from './slides/06-Ranking';
import ProductsSlide from './slides/07-Products';
import TractionSlide from './slides/08-Traction';
import SuccessSlide from './slides/09-Success';
import RoadmapSlide from './slides/10-Roadmap';
import TeamSlide from './slides/11-Team';
import WhyNowSlide from './slides/12-WhyNow';
import CTASlide from './slides/13-CTA';

// ═══════════════════════════════════════════════════════════════
// MAIN APP - Pitch Deck Container
// ═══════════════════════════════════════════════════════════════

const slides = [
  { component: CoverSlide, name: 'Cover' },
  { component: IntroSlide, name: 'Introduction' },
  { component: ProblemSlide, name: 'The Problem' },
  { component: SolutionSlide, name: 'The Solution' },
  { component: MarketSlide, name: 'Market Opportunity' },
  { component: RankingSlide, name: 'Global Ranking' },
  { component: ProductsSlide, name: 'Products' },
  { component: TractionSlide, name: 'Market Traction' },
  { component: SuccessSlide, name: 'Success Story' },
  { component: RoadmapSlide, name: 'Roadmap' },
  { component: TeamSlide, name: 'The Team' },
  { component: WhyNowSlide, name: 'Why Now?' },
  { component: CTASlide, name: 'Thank You' }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef(null);
  const isScrolling = useRef(false);

  const totalSlides = slides.length;
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  // Navigate to specific slide
  const navigateToSlide = useCallback((index) => {
    if (index >= 0 && index < totalSlides && containerRef.current) {
      const slideHeight = window.innerHeight;
      containerRef.current.scrollTo({
        top: index * slideHeight,
        behavior: 'smooth'
      });
      setCurrentSlide(index);
    }
  }, [totalSlides]);

  // Handle scroll to detect current slide
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrolling.current) return;
      
      const scrollTop = container.scrollTop;
      const slideHeight = window.innerHeight;
      const newSlide = Math.round(scrollTop / slideHeight);
      
      if (newSlide !== currentSlide && newSlide >= 0 && newSlide < totalSlides) {
        setCurrentSlide(newSlide);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [currentSlide, totalSlides]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          navigateToSlide(Math.min(currentSlide + 1, totalSlides - 1));
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          navigateToSlide(Math.max(currentSlide - 1, 0));
          break;
        case 'Home':
          e.preventDefault();
          navigateToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          navigateToSlide(totalSlides - 1);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, totalSlides, navigateToSlide]);

  return (
    <div 
      className="app"
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#050508'
      }}
    >
      {/* Logo */}
      <LogoMark />

      {/* Progress bar */}
      <ProgressBar progress={progress} />

      {/* Navigation dots */}
      <Navigation 
        totalSlides={totalSlides}
        currentSlide={currentSlide}
        onNavigate={navigateToSlide}
        slideNames={slides.map(s => s.name)}
      />

      {/* Slide counter */}
      <SlideCounter current={currentSlide} total={totalSlides} />

      {/* Keyboard hint (auto-hides) */}
      <KeyboardHint />

      {/* Slides container */}
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          overflowY: 'auto',
          overflowX: 'hidden',
          scrollSnapType: 'y mandatory',
          scrollBehavior: 'smooth'
        }}
      >
        <AnimatePresence mode="wait">
          {slides.map(({ component: SlideComponent, name }, index) => (
            <SlideComponent key={name} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;


