import React, { useState, useEffect } from 'react';
import { 
  SlideCover, 
  SlideProblem, 
  SlideSolution, 
  SlideInnovation, 
  SlideValidation, 
  SlideBMC, 
  SlideMarket, 
  SlideFinancials, 
  SlideTeam, 
  SlideReferences 
} from './components/Slides';
import { ChevronLeft, ChevronRight, Grid, Printer, MonitorPlay } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'slideshow' | 'scroll'>('slideshow');

  const slides = [
    SlideCover,
    SlideProblem,
    SlideSolution,
    SlideInnovation,
    SlideValidation,
    SlideBMC,
    SlideMarket,
    SlideFinancials,
    SlideTeam,
    SlideReferences
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(curr => curr + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'slideshow') return;
      if (e.key === 'ArrowLeft') prevSlide(); // RTL: Left is previous conceptually if visually arranged, but mostly Next is Left arrow in RTL
      if (e.key === 'ArrowRight') nextSlide();
      // Actually standard Next/Prev keys:
      if (e.key === 'ArrowLeft' || e.key === 'PageDown') nextSlide();
      if (e.key === 'ArrowRight' || e.key === 'PageUp') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, viewMode]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      {/* Controls Bar (Hidden in Print) */}
      <div className="no-print fixed bottom-6 z-50 bg-white/90 backdrop-blur border border-gray-200 shadow-xl rounded-full px-6 py-3 flex items-center gap-6 transition-all duration-300 hover:scale-105">
        
        {viewMode === 'slideshow' && (
          <div className="flex items-center gap-2 border-l pl-4 ml-2 border-gray-200">
             <button 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 text-univ-blue"
              title="Next Slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="font-mono text-sm text-gray-500 w-12 text-center">
              {currentSlide + 1} / {slides.length}
            </span>
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 text-univ-blue"
              title="Previous Slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setViewMode('slideshow')}
            className={`p-2 rounded-full ${viewMode === 'slideshow' ? 'bg-univ-blue text-white' : 'hover:bg-gray-100 text-gray-600'}`}
            title="Presentation Mode"
          >
            <MonitorPlay className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode('scroll')}
            className={`p-2 rounded-full ${viewMode === 'scroll' ? 'bg-univ-blue text-white' : 'hover:bg-gray-100 text-gray-600'}`}
            title="Scroll/Print Mode"
          >
            <Grid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => window.print()}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
            title="Print Slides"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <main className="w-full max-w-7xl p-4 md:p-8 pb-32 print:p-0 print:pb-0">
        {viewMode === 'slideshow' ? (
          <div className="transition-opacity duration-300">
            {React.createElement(slides[currentSlide], { num: currentSlide + 1 })}
          </div>
        ) : (
          <div className="flex flex-col gap-8 print:block print:gap-0">
            {slides.map((SlideComponent, index) => (
              <div key={index} className="print:break-after-page">
                <SlideComponent num={index + 1} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;