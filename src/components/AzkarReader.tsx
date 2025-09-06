import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Menu, Settings, List } from "lucide-react";
import { duasData, type Dua } from "@/data/duas";
import { AzkarMenu } from "./AzkarMenu";
import { AzkarSettings } from "./AzkarSettings";
import { ContentToggleMenu } from "./ContentToggleMenu";
import { type AzkarType } from "@/pages/Index";

interface AzkarReaderProps {
  type: AzkarType;
  onBack: () => void;
}

export interface ReaderSettings {
  showArabic: boolean;
  showTransliteration: boolean;
  showTranslation: boolean;
  showBenefits: boolean;
  arabicFontSize: number;
  otherFontSize: number;
  arabicFontFamily: string;
  otherFontFamily: string;
  backgroundColor: string;
  textColor: string;
}

const defaultSettings: ReaderSettings = {
  showArabic: true,
  showTransliteration: true,
  showTranslation: true,
  showBenefits: false,
  arabicFontSize: 18,
  otherFontSize: 16,
  arabicFontFamily: "Amiri",
  otherFontFamily: "Inter",
  backgroundColor: "paper-cream",
  textColor: "paper"
};

export const AzkarReader: React.FC<AzkarReaderProps> = ({ type, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showContentMenu, setShowContentMenu] = useState(false);
  const [settings, setSettings] = useState<ReaderSettings>(defaultSettings);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const [showCongrats, setShowCongrats] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const duasEntries = Object.entries(duasData[type]);
  const currentDuaEntry = duasEntries[currentIndex];
  const currentDua = currentDuaEntry?.[1];

  // Touch handlers for swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchStart.x - touchEndX;
    const diffY = touchStart.y - touchEndY;
    
    // Only handle horizontal swipes if they're more significant than vertical movement
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      // Prevent default to stop any scrolling for horizontal swipes
      e.preventDefault();
      
      if (diffX > 0) {
        // Swiped left - next azkar
        nextAzkar();
      } else {
        // Swiped right - previous azkar
        previousAzkar();
      }
    }
    // If vertical movement is more significant, allow normal scrolling
    
    setTouchStart(null);
  };

  const nextAzkar = () => {
    if (isTransitioning) return;
    if (showCongrats) return; // Can't go further from congrats
    
    if (currentIndex >= duasEntries.length - 1) {
      // Show congrats page after last azkar
      setSlideDirection('left');
      setIsTransitioning(true);
      setTimeout(() => {
        setShowCongrats(true);
        setIsTransitioning(false);
      }, 200);
    } else {
      setSlideDirection('left');
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(false);
      }, 200);
    }
  };

  const previousAzkar = () => {
    if (isTransitioning) return;
    
    if (showCongrats) {
      // Go back to last azkar from congrats
      setSlideDirection('right');
      setIsTransitioning(true);
      setTimeout(() => {
        setShowCongrats(false);
        setIsTransitioning(false);
      }, 200);
    } else if (currentIndex > 0) {
      setSlideDirection('right');
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
        setIsTransitioning(false);
      }, 200);
    }
  };

  const goToAzkar = (index: number) => {
    if (isTransitioning) return;
    const direction = index > currentIndex ? 'left' : 'right';
    setSlideDirection(direction);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setShowCongrats(false); // Clear congrats state when navigating
      setShowMenu(false);
      setIsTransitioning(false);
    }, 200);
  };

  const getBackgroundClass = () => {
    switch (settings.backgroundColor) {
      case "dawn": return "bg-dawn";
      case "peaceful": return "bg-peaceful";
      case "cream": return "bg-islamic-soft-cream";
      case "white": return "bg-white";
      case "paper-cream": return "bg-paper-cream";
      case "paper-vintage": return "bg-paper-vintage";
      case "paper-warm": return "bg-paper-warm";
      default: return "bg-paper-cream";
    }
  };

  const getTextColorClass = () => {
    switch (settings.textColor) {
      case "dark": return "text-slate-800";
      case "green": return "text-islamic-green";
      case "gold": return "text-islamic-gold";
      case "paper": return "text-paper-text";
      default: return "text-foreground";
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Content */}
      <div
        ref={containerRef}
        className="p-6 pb-24"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          key={showCongrats ? 'congrats' : currentIndex}
          className={`max-w-2xl mx-auto ${getTextColorClass()} transition-all duration-200 ease-out ${
            isTransitioning 
              ? slideDirection === 'left' 
                ? 'transform -translate-x-8 opacity-0' 
                : 'transform translate-x-8 opacity-0'
              : 'transform translate-x-0 opacity-100'
          }`}
        >
          {showCongrats ? (
            /* Congrats Page */
            <div className="text-center py-12">
              <div className="mb-8">
                <div className="text-6xl mb-6">🎉</div>
                <h2 className="text-3xl font-bold mb-4 text-foreground">
                  {type === "morning" ? "بارك الله فيك" : "تقبل الله منك"}
                </h2>
                <p className="text-lg mb-2 text-muted-foreground">
                  {type === "morning" ? "May Allah bless you" : "May Allah accept from you"}
                </p>
                <p className="text-base text-muted-foreground">
                  You have completed all {type === "morning" ? "morning" : "evening"} azkar
                </p>
              </div>
              
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setShowCongrats(false);
                    setCurrentIndex(0);
                  }}
                  className="block w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Read Again
                </button>
                <button
                  onClick={onBack}
                  className="block w-full bg-muted text-foreground px-6 py-3 rounded-lg hover:bg-muted/80 transition-colors"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Arabic Text */}
              {settings.showArabic && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-foreground border-b border-border pb-2">
                    النص العربي
                  </h3>
                  <div className="px-2">
                     <p 
                       className="text-arabic-large leading-loose text-right"
                       style={{ 
                         fontSize: `${settings.arabicFontSize}px`,
                         fontFamily: settings.arabicFontFamily,
                         color: settings.textColor === 'paper' ? 'hsl(var(--paper-text))' : undefined
                       }}
                     >
                       {currentDua?.arabic || "—"}
                     </p>
                  </div>
                </div>
              )}

              {/* Transliteration */}
              {settings.showTransliteration && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-foreground border-b border-border pb-2">
                    Transliteration
                  </h3>
                  <div className="px-2">
                    <p 
                      className="italic leading-relaxed"
                      style={{ 
                        fontSize: `${settings.otherFontSize}px`,
                        fontFamily: settings.otherFontFamily,
                        color: settings.textColor === 'paper' ? 'hsl(var(--paper-text))' : undefined
                      }}
                    >
                      {currentDua?.transcriptions?.kazakh || "—"}
                    </p>
                  </div>
                </div>
              )}

              {/* Translation */}
              {settings.showTranslation && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-foreground border-b border-border pb-2">
                    Translation
                  </h3>
                  <div className="px-2">
                    <p 
                      className="leading-relaxed"
                      style={{ 
                        fontSize: `${settings.otherFontSize}px`,
                        fontFamily: settings.otherFontFamily,
                        color: settings.textColor === 'paper' ? 'hsl(var(--paper-text))' : undefined
                      }}
                    >
                      {currentDua?.translations?.kazakh || "—"}
                    </p>
                  </div>
                </div>
              )}

              {/* Special Notes / Virtues */}
              {settings.showBenefits && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-foreground border-b border-border pb-2">
                    Special Notes / Virtues
                  </h3>
                  <div className="px-2">
                    <p 
                      className="leading-relaxed"
                      style={{ 
                        fontSize: `${settings.otherFontSize}px`,
                        fontFamily: settings.otherFontFamily,
                        color: settings.textColor === 'paper' ? 'hsl(var(--paper-text))' : undefined
                      }}
                    >
                      {currentDua?.description?.kazakh || "—"}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Bottom Tab Navigation */}
      <header className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-border z-10">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          
          <div className="text-center">
            <h1 className="font-semibold text-foreground">
              {type === "morning" ? "أذكار الصباح" : "أذكار المساء"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {showCongrats ? "Completed" : `${currentIndex + 1}/${duasEntries.length}`}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowContentMenu(true)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <List className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShowMenu(true)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Content Toggle Menu */}
      {showContentMenu && (
        <ContentToggleMenu
          settings={settings}
          onSettingsChange={setSettings}
          onClose={() => setShowContentMenu(false)}
        />
      )}

      {/* Menu Modal */}
      {showMenu && (
        <AzkarMenu
          duas={duasEntries.map(([key, dua]) => ({ key, dua }))}
          currentIndex={currentIndex}
          onSelect={goToAzkar}
          onClose={() => setShowMenu(false)}
        />
      )}

      {/* Settings Modal */}
      {showSettings && (
        <AzkarSettings
          settings={settings}
          onSettingsChange={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
};