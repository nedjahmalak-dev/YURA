import React from 'react';

interface SlideLayoutProps {
  children: React.ReactNode;
  slideNumber?: number;
  footerText?: string;
  hideFooter?: boolean;
}

const SlideLayout: React.FC<SlideLayoutProps> = ({ 
  children, 
  slideNumber, 
  footerText = "YURA Solution", 
  hideFooter = false 
}) => {
  return (
    <div className="slide-container relative w-full aspect-video bg-white border border-gray-200 shadow-lg overflow-hidden flex flex-col mx-auto max-w-6xl transition-all duration-300 print:shadow-none print:w-full print:border-none">
      {/* Header Strip */}
      <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-l from-univ-blue via-univ-blue to-incubator-orange z-10"></div>
      
      {/* Main Content Area */}
      <div className="flex-1 px-12 py-10 flex flex-col relative z-0">
        {children}
      </div>

      {/* Footer */}
      {!hideFooter && (
        <div className="absolute bottom-4 left-10 right-10 pt-2 border-t border-gray-100 flex justify-between text-gray-400 text-sm">
          <span>{slideNumber ? String(slideNumber).padStart(2, '0') : ''}</span>
          <span>{footerText}</span>
        </div>
      )}
    </div>
  );
};

export default SlideLayout;