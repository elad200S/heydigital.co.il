import { useState, useEffect, useRef } from 'react';
import { Settings } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';

interface ConsentState {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Tells Google Consent Mode (GTM) what the visitor actually chose. Without this call,
// the consent banner only affects our own localStorage — GTM never finds out, and every
// tag keeps running under its "denied" default regardless of what the user clicked.
const applyConsentToGtm = (state: ConsentState) => {
  window.gtag?.('consent', 'update', {
    analytics_storage: state.analytics ? 'granted' : 'denied',
    ad_storage: state.marketing ? 'granted' : 'denied',
    ad_user_data: state.marketing ? 'granted' : 'denied',
    ad_personalization: state.marketing ? 'granted' : 'denied',
  });
};

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<ConsentState>({
    essential: true,
    analytics: false,
    marketing: false,
  });
  const bannerRef = useRef<HTMLDivElement>(null);

  // Floating margin between the banner and the viewport edges — kept in one place
  // so the reserved page padding below always matches the banner's actual footprint.
  const BANNER_MARGIN = 16;

  // The banner floats just above the bottom edge, which otherwise covers whatever page
  // content (footer links, CTA buttons) happens to sit there. Reserve its height plus
  // its own margin as page bottom padding while it's visible, instead of overlapping
  // — this protects content once the page is scrolled all the way down.
  //
  // It does NOT protect a 100vh hero on the very first paint (before any scrolling,
  // body padding-bottom is invisible — it only shows up once you scroll to it). For
  // that case we also publish the reserved height as a CSS var, which min-h-screen
  // sections (the hero) subtract from their own height so their last visible content
  // never sits directly under the banner.
  useEffect(() => {
    const root = document.documentElement.style;
    if (!isVisible) {
      document.body.style.paddingBottom = '';
      root.setProperty('--cookie-banner-space', '0px');
      return;
    }
    const el = bannerRef.current;
    if (!el) return;
    const applyPadding = () => {
      const space = `${el.offsetHeight + BANNER_MARGIN}px`;
      document.body.style.paddingBottom = space;
      root.setProperty('--cookie-banner-space', space);
    };
    applyPadding();
    const observer = new ResizeObserver(applyPadding);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = '';
      root.setProperty('--cookie-banner-space', '0px');
    };
  }, [isVisible]);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    
    if (!consent) {
      setIsVisible(true);
    } else {
      try {
        const stored = JSON.parse(consent);
        setPreferences(stored);
        // Consent Mode defaults to "denied" on every fresh pageload (set in index.html) —
        // a returning visitor's earlier choice has to be re-applied every time, not just once.
        applyConsentToGtm(stored);
      } catch {
        setIsVisible(true);
      }
    }
  }, []);

  const saveConsent = (state: ConsentState) => {
    localStorage.setItem('cookie-consent', JSON.stringify(state));
    applyConsentToGtm(state);
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => {
    const allEnabled: ConsentState = {
      essential: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allEnabled);
    saveConsent(allEnabled);
  };

  const handleDeny = () => {
    const essentialOnly: ConsentState = {
      essential: true,
      analytics: false,
      marketing: false,
    };
    setPreferences(essentialOnly);
    saveConsent(essentialOnly);
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };


  if (!isVisible) return null;

  return (
    <>
      {/* Floating bottom banner — margined off the edges (not glued to the viewport
          bottom) so it never crowds whatever CTA/content sits just above it. */}
      <div className="fixed inset-x-4 bottom-4 z-50 flex justify-center max-sm:right-auto max-sm:left-[58px] max-sm:w-[50vw]" dir="rtl">
        <div
          ref={bannerRef}
          className="w-full max-w-3xl sm:scale-[0.8] rounded-none border border-border bg-card/95 shadow-2xl"
          style={{ backdropFilter: 'blur(16px)', transformOrigin: 'bottom center' }}
        >
          <div className="px-3 py-3 sm:px-5 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Text Content */}
            <p className="text-[11px] leading-snug sm:text-sm text-muted-foreground text-center sm:text-right flex-1">
              אנו משתמשים ב-Cookies כדי לשפר את חווית הגלישה שלך.{' '}
              <a 
                href="/privacy" 
                className="text-primary hover:underline font-medium"
              >
                מדיניות פרטיות
              </a>
              {' · '}
              <a 
                href="/cookies" 
                className="text-primary hover:underline font-medium"
              >
                מדיניות Cookies
              </a>
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <button
                onClick={() => setShowPreferences(true)}
                className="px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-none hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                העדפות
              </button>
              <button
                onClick={handleDeny}
                className="px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-none hover:bg-muted transition-colors"
              >
                דחה
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-primary text-primary-foreground rounded-none text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                אשר
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Preferences Modal */}
      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right">העדפות Cookies</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Essential Cookies */}
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Cookies חיוניים</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Cookies אלו נדרשים לתפקוד האתר ואינם ניתנים לכיבוי.
                </p>
              </div>
              <Switch 
                checked={true} 
                disabled 
                className="mr-4"
              />
            </div>

            {/* Analytics Cookies */}
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Cookies אנליטיקה</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  עוזרים לנו להבין כיצד מבקרים משתמשים באתר.
                </p>
              </div>
              <Switch 
                checked={preferences.analytics}
                onCheckedChange={(checked) => 
                  setPreferences(prev => ({ ...prev, analytics: checked }))
                }
                className="mr-4"
              />
            </div>

            {/* Marketing Cookies */}
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Cookies שיווק</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  משמשים להצגת פרסומות רלוונטיות עבורך.
                </p>
              </div>
              <Switch 
                checked={preferences.marketing}
                onCheckedChange={(checked) => 
                  setPreferences(prev => ({ ...prev, marketing: checked }))
                }
                className="mr-4"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              onClick={() => setShowPreferences(false)}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
            >
              ביטול
            </button>
            <button
              onClick={handleSavePreferences}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              שמור העדפות
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;
