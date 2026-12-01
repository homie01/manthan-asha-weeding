import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import { WEDDING_DATA } from '../data/weddingData';

const SECTION_VIEWPORT = { once: true, amount: 0 };
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function LocationMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const [copied, setCopied] = useState(false);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const activeLoc = WEDDING_DATA.locations[activeIndex];

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [activeLoc.lat, activeLoc.lng],
      zoom: 15,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'location-showcase-pin',
      html: `<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 0C6.716 0 0 6.716 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.716 23.284 0 15 0z" fill="rgb(234, 67, 53)"></path>
        <circle cx="15" cy="15" r="5.5" fill="#ffffff"></circle>
      </svg>`,
      iconSize: [30, 40],
      iconAnchor: [15, 40],
    });

    const marker = L.marker([activeLoc.lat, activeLoc.lng], { icon: pinIcon }).addTo(map);

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;
    const latLng = [activeLoc.lat, activeLoc.lng];
    marker.setLatLng(latLng);
    map.setView(latLng, 15, { animate: true });
  }, [activeLoc]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (interactive) {
      map.dragging.enable();
      map.scrollWheelZoom.enable();
      map.doubleClickZoom.enable();
      map.touchZoom.enable();
    } else {
      map.dragging.disable();
      map.scrollWheelZoom.disable();
      map.doubleClickZoom.disable();
      map.touchZoom.disable();
    }
  }, [interactive]);

  const handleRecenter = (e) => {
    e.stopPropagation();
    if (mapRef.current) {
      mapRef.current.setView([activeLoc.lat, activeLoc.lng], 15, { animate: true });
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(activeLoc.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if unavailable
    }
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${activeLoc.lat}, ${activeLoc.lng}`
  )}`;

  return (
    <div className="z-[1] w-full bp1280:w-[1138px] bp1515:w-[76%] bp1920:w-[75%] bp1920:h-[457px] flex flex-col items-center gap-[20px] px-[24px] bp768:gap-[35.721px] bp768:px-[42.865px] bp834:gap-[38.791px] bp834:px-[46.549px] bp960:gap-[44.651px] bp960:px-[53.581px] bp1280:gap-[59.535px] bp1280:px-[71.442px] bp1515:gap-[50px] bp1515:py-[33px] bp1515:px-[84.558px] bp1920:gap-[89.302px] bp1920:px-[107.163px]">
      <motion.h2
        initial={{ opacity: 0, scale: 0.94, y: 56 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={SECTION_VIEWPORT}
        transition={{ type: 'tween', ease: EASE_OUT_EXPO, delay: 0, duration: 1.4 }}
        className="z-[1] w-full font-minion-semibold ot-features text-[1.6125rem] leading-[1.2em] text-center text-[#5f250f] will-change-transform"
      >
        Looking forward to see you
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 56 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={SECTION_VIEWPORT}
        transition={{ type: 'tween', ease: EASE_OUT_EXPO, delay: 0.15, duration: 1.4 }}
        className="w-full h-full flex flex-col bp768:flex-row bp834:flex-row bp960:flex-row bp1280:flex-row bp1515:flex-row bp1920:flex-row gap-[24px] items-stretch font-sans will-change-transform"
      >
        {/* Map Box */}
        <div
          onClick={() => !interactive && setInteractive(true)}
          data-lenis-prevent={interactive ? 'true' : undefined}
          className="relative rounded-[16px] overflow-hidden flex-1 basis-1/2 min-h-[320px] bg-[#ddd]"
        >
          <div
            ref={mapContainerRef}
            aria-label={`Map showing ${activeLoc.label}`}
            role="region"
            className={`w-full h-full min-h-[320px] ${!interactive ? 'pointer-events-none' : ''}`}
          />

          {!interactive ? (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-[14px] py-[8px] rounded-[20px] bg-black/60 text-white text-[13px] font-normal font-inter leading-[1.3em] whitespace-nowrap pointer-events-none z-[500] transition-opacity duration-200">
              Tap to interact with map
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setInteractive(false);
              }}
              className="absolute top-[12px] left-[12px] px-[10px] py-[6px] rounded-[8px] border-none bg-black/65 hover:bg-black/80 text-white text-[12px] font-medium font-inter leading-[1em] cursor-pointer z-[500] transition-colors"
            >
              Done
            </button>
          )}

          <div className="absolute top-[12px] right-[12px] max-w-[45%] px-[14px] py-[8px] rounded-[8px] bg-black/55 text-white text-[13px] font-normal text-center leading-[1.3em] font-inter pointer-events-none z-[500]">
            {activeLoc.badge}
          </div>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-[12px] right-[12px] flex items-center gap-[6px] px-[12px] py-[8px] rounded-[8px] bg-black/55 hover:bg-black/70 text-white text-[13px] font-normal font-inter leading-[1.3em] no-underline z-[500] transition-colors"
          >
            Open in Google Maps
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17L17 7M17 7H8M17 7V16"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Recenter map on location"
            title="Recenter"
            className="absolute bottom-[12px] left-[12px] flex items-center justify-center w-[34px] h-[34px] rounded-[8px] border-none bg-black/55 hover:bg-black/70 text-white cursor-pointer z-[500] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3v3m0 12v3m9-9h-3M6 12H3m15 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Venue Details & Location Buttons */}
        <div className="flex-1 basis-1/2 flex flex-col gap-[16px] justify-start">
          <div className="relative w-full py-[20px] pl-[24px] pr-[56px] rounded-[16px] bg-[#e8c089] text-[#6e3704] text-left flex-1">
            <div className="text-[19px] font-semibold font-minion-semibold leading-[1.3em] mb-[6px]">
              {activeLoc.venueName}
            </div>
            <div className="text-[15px] font-minion-medium font-medium leading-[1.4em] opacity-80 whitespace-pre-line">
              {activeLoc.address}
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              aria-label="Copy address to clipboard"
              title={copied ? 'Copied!' : 'Copy address'}
              className="absolute bottom-[16px] right-[16px] flex items-center justify-center w-[32px] h-[32px] rounded-[8px] border-none bg-white/15 hover:bg-white/25 text-[#6e3704] cursor-pointer transition-colors"
            >
              {copied ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" stroke="currentColor" strokeWidth="2" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-[12px]">
            {WEDDING_DATA.locations.map((loc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full py-[14px] px-[16px] rounded-[16px] border text-[15px] font-bold font-minion-bold leading-[1em] cursor-pointer transition-colors ${
                    isActive
                      ? 'border-[#b37443] bg-[#b37443] text-white'
                      : 'border-[#d0d0d0] bg-white text-[#6e3704] hover:border-[#b37443]/60'
                  }`}
                >
                  {loc.label}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
