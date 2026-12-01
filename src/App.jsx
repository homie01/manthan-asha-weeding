import { useEffect, useRef, useState } from 'react';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import MeetAndGallerySection from './components/MeetAndGallerySection';
import LocationMap from './components/LocationMap';
import RsvpForm from './components/RsvpForm';
import CountdownSection from './components/CountdownSection';
import MusicButton from './components/MusicButton';
import SmoothScroll from './components/SmoothScroll';

const BREAKPOINTS = [768, 834, 960, 1280, 1515, 1920];

function computeLayoutState() {
  if (typeof document === 'undefined') {
    return { contentStyle: {}, mobileScale: 1, isMobile: false };
  }
  const w = document.documentElement.clientWidth;
  if (!w) {
    return { contentStyle: {}, mobileScale: 1, isMobile: false };
  }
  if (w < 768) {
    const scale = w / 430;
    return {
      isMobile: true,
      mobileScale: scale,
      contentStyle: {
        width: '430px',
        minWidth: '430px',
        maxWidth: '430px',
        transform: Math.abs(scale - 1) > 0.003 ? `scale(${scale})` : undefined,
        transformOrigin: '50% 0',
        zoom: undefined,
      },
    };
  }
  let b = BREAKPOINTS[0];
  for (const bp of BREAKPOINTS) {
    if (bp <= w) b = bp;
  }
  return {
    isMobile: false,
    mobileScale: 1,
    contentStyle: {
      width: `${b}px`,
      minWidth: `${b}px`,
      maxWidth: `${b}px`,
      zoom: w / b,
      transform: undefined,
    },
  };
}

function useResponsiveInvitationScale(contentRef) {
  const [layout, setLayout] = useState(() => computeLayoutState());
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const updateScale = () => {
      setLayout(computeLayoutState());
    };
    const updateHeight = () => {
      const el = contentRef.current;
      if (!el) return;
      const h = el.offsetHeight;
      setContentHeight((prev) => (Math.abs(prev - h) < 1 ? prev : h));
    };

    updateScale();
    updateHeight();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeight) : null;
    if (ro && contentRef.current) ro.observe(contentRef.current);
    window.addEventListener('resize', updateScale);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [contentRef]);

  const outerHeight =
    layout.isMobile && contentHeight > 0 && Math.abs(layout.mobileScale - 1) > 0.003
      ? Math.ceil(contentHeight * layout.mobileScale)
      : undefined;

  return {
    contentStyle: layout.contentStyle,
    outerStyle: outerHeight ? { height: `${outerHeight}px` } : undefined,
  };
}

export default function App() {
  const contentRef = useRef(null);
  const { contentStyle, outerStyle } = useResponsiveInvitationScale(contentRef);

  return (
    <div className="min-h-screen w-full bg-[#fff0e1] flex flex-col items-center justify-start relative overflow-clip">
      <SmoothScroll intensity={60} />
      <div
        style={outerStyle}
        className="w-full relative flex justify-center items-start overflow-clip bg-[#fff0e1]"
      >
        <div
          ref={contentRef}
          style={contentStyle}
          className="relative shrink-0 w-[430px] bp768:w-[768px] bp834:w-[834px] bp960:w-[960px] bp1280:w-[1280px] bp1515:w-[1515px] bp1920:w-[1920px]"
        >
          <main className="w-full bg-[#fff0e1] flex flex-col items-center justify-start relative overflow-clip">
            {/* Section 1: Hero & Timeline */}
            <div className="w-full flex flex-col items-center relative overflow-visible">
              <HeroSection />
              <TimelineSection />
            </div>

            {/* Section 2: Meet & Photo Gallery */}
            <MeetAndGallerySection />

            {/* Section 3: Location, RSVP & Countdown */}
            <section
              aria-label="Location, RSVP and Countdown"
              className="w-full flex flex-col items-center justify-start relative overflow-clip"
            >
              <div className="z-[4] w-full flex flex-col items-center justify-start relative overflow-clip">
                <div className="z-[2] w-full flex flex-col items-center justify-start pt-[30px] relative">
                  <div className="w-full flex flex-col items-center justify-start gap-[48px] bp768:gap-[85.73px] bp834:gap-[93.098px] bp960:gap-[107.163px] bp1280:gap-[142.884px] bp1515:gap-[46px] bp1920:gap-[119px]">
                    <LocationMap />
                    <RsvpForm />
                    <CountdownSection />
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>

        <MusicButton />
      </div>
    </div>
  );
}
