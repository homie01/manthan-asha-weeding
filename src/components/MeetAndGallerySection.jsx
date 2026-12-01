import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';

import mandapBgImg from '../assets/mandap-bg.jpg';
import storyFrameImg from '../assets/story-frame.webp';
import scrollBorderImg from '../assets/scroll-border.webp';
import p1Img from '../assets/image/P-1.webp';
import p2Img from '../assets/image/P-2.jpeg';
import p3Img from '../assets/image/P-3.jpeg';
import p4Img from '../assets/image/P-4.webp';
import p5Img from '../assets/image/P-5.jpeg';
import p6Img from '../assets/image/P-6.jpeg';
import p7Img from '../assets/image/P-7.webp';
import p8Img from '../assets/image/P-8.webp';
import p9Img from '../assets/image/P-9.jpeg';
import p10Img from '../assets/image/P-10.webp';
import p11Img from '../assets/image/P-11.webp';
import p12Img from '../assets/image/P-12.webp';
import p13Img from '../assets/image/P-13.webp';
import p14Img from '../assets/image/P-14.webp';
import p15Img from '../assets/image/P-15.webp';
import couplePhotoImg from '../assets/couple-photo.jpeg';
import venueArchFrameImg from '../assets/venue-arch-frame.png';

const GALLERY_IMAGES = [
  { src: p1Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 1' },
  { src: p2Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 2' },
  { src: p3Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 3' },
  { src: p4Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 4' },
  { src: p5Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 5' },
  { src: p6Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 6' },
  { src: p7Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 7' },
  { src: p8Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 8' },
  { src: p9Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 9' },
  { src: p10Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 10' },
  { src: p11Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 11' },
  { src: p12Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 12' },
  { src: p13Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 13' },
  { src: p14Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 14' },
  { src: p15Img, aspect: 'aspect-[0.70229]', alt: 'Gallery photo 15' },
];

function PhotoTicker() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const setWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const intentRef = useRef('idle'); // 'idle' | 'pending' | 'horizontal' | 'vertical'
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      setWidthRef.current = track.scrollWidth / 2;
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(track);

    let rafId = 0;
    let lastTime = performance.now();
    const velocity = 70; // px/sec matching Framer tickerEffectVelocity: 70

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const cycle = setWidthRef.current;
      if (cycle > 0) {
        if (intentRef.current !== 'horizontal' && !shouldReduceMotion) {
          offsetRef.current -= velocity * dt;
        }
        offsetRef.current = ((offsetRef.current % cycle) - cycle) % cycle;
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [shouldReduceMotion]);

  const onPointerDown = (e) => {
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartOffsetRef.current = offsetRef.current;
    if (e.pointerType === 'mouse') {
      intentRef.current = 'horizontal';
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } else {
      intentRef.current = 'pending';
    }
  };

  const onPointerMove = (e) => {
    if (intentRef.current === 'idle' || intentRef.current === 'vertical') return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;

    if (intentRef.current === 'pending') {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx) || Math.abs(dx) < Math.abs(dy) * 1.5) {
        intentRef.current = 'vertical';
        return;
      }
      intentRef.current = 'horizontal';
      dragStartXRef.current = e.clientX;
      dragStartOffsetRef.current = offsetRef.current;
      return;
    }

    offsetRef.current = dragStartOffsetRef.current + (e.clientX - dragStartXRef.current);
  };

  const onPointerUp = (e) => {
    if (intentRef.current === 'idle') return;
    intentRef.current = 'idle';
    if (e.pointerType === 'mouse') {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="w-full overflow-x-clip flex relative select-none cursor-grab active:cursor-grabbing touch-pan-y"
    >
      <ul
        ref={trackRef}
        className="flex flex-row items-center gap-[15px] m-0 p-0 pr-[15px] list-none w-max will-change-transform"
      >
        {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((item, idx) => (
          <li key={idx} className="shrink-0">
            <div className={`relative w-[180px] ${item.aspect} overflow-clip`}>
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                className="block w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MeetAndGallerySection() {
  const storyTextRef = useRef(null);
  const words = WEDDING_DATA.meetStoryText.split(/\s+/);
  const [litIndex, setLitIndex] = useState(-1);

  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let lastTs = performance.now();

    const computeTarget = () => {
      const el = storyTextRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Exact GSAP ScrollTrigger bounds: start "top 85%", end "bottom 30%"
      const startTop = vh * 0.85;
      const endTop = vh * 0.30 - rect.height;
      const total = Math.max(1, startTop - endTop);
      targetProgress = Math.max(0, Math.min(1, (startTop - rect.top) / total));
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      // Smooth scrub: 0.3s damping matching GSAP scrub: 0.3
      const alpha = 1 - Math.exp(-dt / 0.12);
      currentProgress += (targetProgress - currentProgress) * alpha;
      const nextLit = Math.floor(currentProgress * words.length);
      setLitIndex((prev) => (prev === nextLit ? prev : nextLit));
      rafId = requestAnimationFrame(tick);
    };

    computeTarget();
    currentProgress = targetProgress;
    setLitIndex(Math.floor(currentProgress * words.length));
    rafId = requestAnimationFrame(tick);

    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
    };
  }, [words.length]);

  return (
    <section
      aria-label="Meet the Bride and Groom"
      className="relative w-full flex flex-col justify-start items-center overflow-clip"
    >
      {/* Main Group - Meet */}
      <div className="relative z-[3] w-full flex flex-col justify-start items-center gap-[24px] pt-[523px] pb-[10px] bp768:gap-[42.865px] bp768:pt-[934.102px] bp768:pb-[17.86px] bp834:gap-[46.549px] bp834:pt-[1014.38px] bp834:pb-[19.395px] bp960:gap-[53.581px] bp960:pt-[1167.63px] bp960:pb-[22.326px] bp1280:gap-[71.442px] bp1280:pt-[1556.84px] bp1280:pb-[29.767px] bp1515:gap-[84.558px] bp1515:pt-[1842.66px] bp1515:pb-[35.233px] bp1920:gap-[107.163px] bp1920:pt-[2335.26px] bp1920:pb-[44.651px] shadow-[inset_0_-3px_#fff0e1] overflow-clip">
        {/* Mandap Background */}
        <div className="pointer-events-none z-[0] aspect-[0.266963/1] w-full bp1920:w-auto bp1920:right-0 h-auto absolute top-0 left-0">
          <img src={mandapBgImg} alt="" className="block w-full h-full object-cover object-top" />
        </div>

        {/* Meet Heading */}
        <div className="z-[1] w-full flex flex-col items-center px-[24px] bp768:px-[42.865px] bp834:px-[46.549px] bp960:px-[53.581px] bp1280:px-[71.442px] bp1515:px-[84.558px] bp1920:px-[107.163px]">
          <motion.h2
            initial={{ opacity: 0, scale: 1.35, y: 110 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ type: 'spring', bounce: 0.14, delay: 0, duration: 1 }}
            className="z-[2] w-full font-minion-semibold ot-features text-[2.125rem] leading-[1.2em] text-center text-[#5f250f] will-change-transform"
            style={{ fontFeatureSettings: '"blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on, "ss01" on' }}
          >
            Meet the
            <br />
            BRIDE &amp; GROOM
          </motion.h2>
        </div>

        {/* Meet Story Group */}
        <div className="z-[1] w-full flex flex-col items-center px-[24px] bp768:px-[42.865px] bp834:px-[46.549px] bp960:px-[53.581px] bp1280:px-[71.442px] bp1515:px-[84.558px] bp1920:px-[107.163px]">
          <div className="relative z-[2] aspect-[0.812332] w-[337px] bp768:w-[602px] bp834:w-[654px] bp960:w-[752px] bp1280:w-[1003px] bp1515:w-[1187px] bp1920:w-[1505px] overflow-visible">
            <img src={storyFrameImg} alt="" className="block w-full h-full object-cover object-center" />
            <motion.div
              ref={storyTextRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], delay: 0, duration: 1.2 }}
              className="z-[1] absolute inset-x-[10.5%] top-[33%] bottom-[17%] flex items-center justify-center overflow-hidden"
            >
              <p className="w-full font-minion-medium text-[0.8125rem] leading-[1.22em] text-center select-text">
                {words.map((word, idx) => (
                  <span
                    key={idx}
                    className="inline-block mr-[0.22em] transition-colors duration-300 ease-linear will-change-[color]"
                    style={{
                      color: idx <= litIndex ? 'rgb(95, 37, 15)' : 'rgba(95, 37, 15, 0.22)',
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scroll Photos Ticker */}
        <div className="z-[1] w-full flex flex-col items-center gap-[12px] bp768:gap-[21.433px] bp834:gap-[23.274px] bp960:gap-[26.791px] bp1280:gap-[35.721px] bp1515:gap-[42.279px] bp1920:gap-[53.581px]">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
            className="relative w-full bg-[#fff0e1] flex items-center justify-center overflow-clip will-change-transform"
          >
            {/* Top ornate border */}
            <div className="pointer-events-none select-none z-[2] absolute inset-x-0 top-[-30px] bottom-[227px] rotate-180 overflow-clip">
              <img src={scrollBorderImg} alt="" className="block w-full h-full object-cover" />
            </div>

            {/* Bottom ornate border */}
            <div className="pointer-events-none select-none z-[2] absolute bottom-[-25px] left-[-41px] w-[119%] h-[55px] overflow-clip">
              <img src={scrollBorderImg} alt="" className="block w-full h-full object-cover" />
            </div>

            {/* Marquee track */}
            <PhotoTicker />
          </motion.div>

          {/* Couple Photo & Venue Arch */}
          <div className="relative z-[4] w-full flex flex-col items-center overflow-clip">
            <div className="z-[0] w-full h-[89%] absolute top-[10px] bp768:top-[18px] bp834:top-[20px] bp960:top-[23px] bp1280:top-[31px] bp1515:top-[36px] bp1920:top-[46px] left-0 overflow-clip">
              <img
                src={couplePhotoImg}
                alt="Manthan and Asha"
                className="block w-full h-full object-cover object-center"
              />
            </div>

            <div className="relative z-[1] w-full flex flex-col items-center overflow-clip">
              <div className="relative z-[1] w-full aspect-[1.45946/1] overflow-visible">
                <img
                  src={venueArchFrameImg}
                  alt=""
                  className="block w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
