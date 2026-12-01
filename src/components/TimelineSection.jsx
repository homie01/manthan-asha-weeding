import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ParallaxLayer } from './ScrollMotion';

import peacockBgImg from '../assets/peacock-bg.webp';
import peacockPillarBgImg from '../assets/peacock-pillar-bg.webp';
import eventCardFrameImg from '../assets/event-card-frame.png';
import pillarLeftImg from '../assets/pillar-ornament-left.webp';
import pillarLeftAltImg from '../assets/pillar-ornament-left-alt.webp';
import pillarRightImg from '../assets/pillar-ornament-right.webp';
import lotusDividerImg from '../assets/lotus-divider.webp';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

function getEventLiveStatus(ev, nowMs) {
  const startMs = new Date(ev.startISO).getTime();
  const endMs = new Date(ev.endISO).getTime();

  if (nowMs >= startMs && nowMs <= endMs) {
    return { state: 'live', label: 'Live Now' };
  }
  if (nowMs > endMs) {
    return { state: 'done', label: 'Celebrated' };
  }

  const diffSec = Math.max(0, Math.floor((startMs - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);

  if (days >= 1) {
    return { state: 'upcoming', label: `In ${days}d ${hours}h` };
  }
  if (hours >= 1) {
    return { state: 'upcoming', label: `In ${hours}h ${mins}m` };
  }
  const secs = diffSec % 60;
  return { state: 'soon', label: `In ${mins}m ${secs}s` };
}

function getTimelineBannerText(events, nowMs) {
  const liveEv = events.find((ev) => {
    const s = new Date(ev.startISO).getTime();
    const e = new Date(ev.endISO).getTime();
    return nowMs >= s && nowMs <= e;
  });
  if (liveEv) {
    return `Happening Now: ${liveEv.title}`;
  }

  const nextEv = events.find((ev) => new Date(ev.startISO).getTime() > nowMs);
  if (!nextEv) {
    return 'All Celebrations Completed';
  }

  const diff = Math.max(0, new Date(nextEv.startISO).getTime() - nowMs);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `Next: ${nextEv.title} in ${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

export default function TimelineSection() {
  const isDesktop = useIsDesktop();
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const liveSummary = getTimelineBannerText(WEDDING_DATA.events, nowMs);

  return (
    <section
      aria-label="Wedding Events Timeline"
      className="relative z-[2] w-[101%] h-min flex flex-col justify-start items-center overflow-clip"
    >
      {/* Peacock Backgrounds */}
      <div className="flex flex-col justify-start items-start w-full h-[78%] absolute top-0 left-0 pointer-events-none">
        <div className="z-[1] aspect-[0.200647/1] h-auto absolute top-[329px] left-[-1px] right-[-1px] bp768:left-auto bp768:right-0 bp768:w-[779px] bp768:top-[588px] bp834:left-auto bp834:right-0 bp834:w-[846px] bp834:top-[638px] bp960:left-auto bp960:right-0 bp960:w-[973px] bp960:top-[735px] bp1280:left-[-1px] bp1280:right-[-1px] bp1280:w-auto bp1280:top-[979px] bp1515:top-[1159px] bp1920:top-[1469px] overflow-visible">
          <img src={peacockBgImg} alt="" className="block w-full h-full object-contain object-center" />
        </div>

        {/* Peacock Pillar Background with Framer parallax speed 90 */}
        <div className="z-[0] aspect-[0.916794/1] h-auto absolute top-[231px] left-[-1px] right-[-1px] bp768:left-auto bp768:right-0 bp768:w-[779px] bp768:top-[413px] bp834:left-auto bp834:right-0 bp834:w-[846px] bp834:top-[448px] bp960:left-auto bp960:right-0 bp960:w-[973px] bp960:top-[516px] bp1280:left-[-1px] bp1280:right-[-1px] bp1280:w-auto bp1280:top-[688px] bp1515:top-[814px] bp1920:top-[1031px] overflow-visible">
          <ParallaxLayer speed={90} className="w-full h-full">
            <img src={peacockPillarBgImg} alt="" className="block w-full h-full object-cover object-center" />
          </ParallaxLayer>
        </div>
      </div>

      {/* Event Main Group */}
      <div className="relative z-[9] flex flex-col justify-start items-center w-full h-min gap-[24px] pt-[949px] px-[24px] bp768:gap-[42.865px] bp768:pt-[1694.96px] bp768:px-[42.865px] bp834:gap-[46.549px] bp834:pt-[1840.62px] bp834:px-[46.549px] bp960:gap-[53.581px] bp960:pt-[2118.7px] bp960:px-[53.581px] bp1280:gap-[71.442px] bp1280:pt-[2824.93px] bp1280:px-[71.442px] bp1515:gap-[84.558px] bp1515:pt-[3343.57px] bp1515:px-[84.558px] bp1920:gap-[107.163px] bp1920:pt-[4237.4px] bp1920:px-[107.163px]">
        {/* Event Heading */}
        <div className="flex flex-col justify-start items-center w-[78%] gap-[12px] bp768:gap-[21.433px] bp834:gap-[23.274px] bp960:gap-[26.791px] bp1280:gap-[35.721px] bp1515:gap-[42.279px] bp1920:gap-[53.581px]">
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', bounce: 0.1, delay: 0, duration: 1.2 }}
            className="z-[10] w-full font-minion-semibold ot-features text-[1.75rem] leading-[1.2em] text-center text-[#5f250f]"
          >
            {WEDDING_DATA.timelineHeading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', bounce: 0.1, delay: 0.18, duration: 1.2 }}
            className="z-[10] w-full font-minion-medium ot-features text-[0.9375rem] leading-[1.2em] text-center text-[#5f250f]"
          >
            {WEDDING_DATA.timelineSubtext}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', bounce: 0.1, delay: 0.28, duration: 1 }}
            className="z-[10] inline-flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-[#ab5626]/10 border border-[#ab5626]/25 font-minion-semibold ot-features text-[0.6875rem] leading-[1.2em] text-[#ab5626]"
          >
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#ab5626] animate-pulse" />
            <span>{liveSummary}</span>
          </motion.div>
        </div>

        {/* Events Container */}
        <div className="relative flex flex-col justify-start items-center w-full h-min overflow-visible">
          {/* All Events Grid */}
          <div className="flex flex-wrap justify-center items-center w-[81%] bp834:w-[612px] bp960:w-[704px] bp1280:w-[938px] bp1515:w-[81%] bp1920:w-[85%] gap-y-[31px] gap-x-[16px] bp768:gap-y-[55.367px] bp768:gap-x-[28.577px] bp834:gap-y-[60.126px] bp834:gap-x-[31.033px] bp960:gap-y-[69.209px] bp960:gap-x-[35.721px] bp1280:gap-y-[92.279px] bp1280:gap-x-[47.628px] bp1515:gap-y-[109.221px] bp1515:gap-x-[56.372px] bp1920:gap-y-[138.419px] bp1920:gap-x-[71.442px]">
            {WEDDING_DATA.events.map((ev, index) => {
              const isRightMobileCol = index % 2 === 1;
              const initial = isDesktop
                ? { opacity: 0, rotate: -10, x: -60, y: 50 }
                : isRightMobileCol
                  ? { opacity: 0, rotate: 10, x: 60, y: 50 }
                  : { opacity: 0, rotate: -10, x: -60, y: 50 };

              const desktopDelays = [0, 0.3, 0.6];
              const delay = isDesktop ? desktopDelays[index % 3] : isRightMobileCol ? 0.1 : 0;
              const liveStatus = getEventLiveStatus(ev, nowMs);

              return (
                <motion.article
                  key={`${ev.id}-${isDesktop ? 'd' : 'm'}`}
                  initial={initial}
                  whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ type: 'spring', bounce: 0.1, delay, duration: 1.2 }}
                  className="relative z-[9] flex flex-col justify-start items-center w-[148px] min-h-[229px] pt-[37px] px-[12px] pb-[70px] bp768:w-[29%] bp768:min-h-[261.616px] bp768:pt-[42.27px] bp768:px-[13.709px] bp768:pb-[79.97px] bp834:w-[29%] bp834:min-h-[284.098px] bp834:pt-[45.902px] bp834:px-[14.887px] bp834:pb-[86.842px] bp960:w-[29%] bp960:min-h-[327.019px] bp960:pt-[52.837px] bp960:px-[17.136px] bp960:pb-[99.962px] bp1280:w-[29%] bp1280:min-h-[436.026px] bp1280:pt-[70.45px] bp1280:px-[22.849px] bp1280:pb-[133.283px] bp1515:w-[29%] bp1515:min-h-[516.078px] bp1515:pt-[83.384px] bp1515:px-[27.043px] bp1515:pb-[157.753px] bp1920:w-[29%] bp1920:min-h-[654.039px] bp1920:pt-[105.674px] bp1920:px-[34.273px] bp1920:pb-[199.925px] overflow-visible will-change-transform"
                >
                  <div className="absolute inset-0">
                    <img
                      src={eventCardFrameImg}
                      alt=""
                      className="block w-full h-full object-cover object-center"
                    />
                  </div>

                      <div className="relative flex flex-col justify-center items-center w-full h-[115px] gap-[6px] bp768:h-[139px] bp768:gap-[6px] bp834:h-[151px] bp834:gap-[7px] bp960:h-[174px] bp960:gap-[8px] bp1280:h-[232px] bp1280:gap-[11px] bp1515:h-[275px] bp1515:gap-[13px] bp1920:h-[348px] bp1920:gap-[16px] overflow-clip">
                        <h3 className="w-full font-minion-semibold ot-features mobile:text-[1.35rem] mobile:leading-[1em] text-[0.92rem] leading-[1.15em] text-center text-[#ab5626] max-h-[56px] bp768:max-h-[63.976px] bp834:max-h-[69.474px] bp960:max-h-[79.97px] bp1280:max-h-[106.626px] bp1515:max-h-[126.202px] bp1920:max-h-[159.94px] overflow-clip">
                          {ev.title}
                        </h3>

                          <div className="flex flex-col items-center w-full">
                            <p className="w-full font-minion-semibold ot-features mobile:text-[0.65rem] text-[0.46125rem] leading-[1.135em] text-center text-[#5f250f]">
                              {ev.date}
                            </p>
                            <p className="w-full font-minion-regular ot-features mobile:text-[0.6875rem] text-[0.422813rem] leading-[1.23818em] text-center text-[#5f250f]">
                              {ev.venue}
                            </p>
                            <p className="w-full font-minion-regular ot-features mobile:text-[0.6875rem] text-[0.422813rem] leading-[1.23818em] text-center text-[#5f250f]">
                              {ev.time}
                            </p>
                          </div>

                          <span
                            className={`inline-flex items-center gap-[3px] px-[6px] py-[2px] rounded-full font-minion-semibold ot-features mobile:text-[0.55rem] text-[0.35rem] leading-[1em] whitespace-nowrap ${liveStatus.state === 'live'
                                ? 'bg-[#18ba54]/15 text-[#128a3e]'
                                : liveStatus.state === 'done'
                                  ? 'bg-[#5f250f]/10 text-[#5f250f]/65'
                                  : 'bg-[#ab5626]/12 text-[#ab5626]'
                              }`}
                          >
                            {liveStatus.state === 'live' && (
                              <span className="inline-block w-[4px] h-[4px] rounded-full bg-[#18ba54] animate-pulse" />
                            )}
                            {liveStatus.label}
                          </span>
                        </div>
                      </motion.article>
                      );
            })}
                  </div>

                  {/* Pillar Ornaments */}
                  <div className="pointer-events-none z-[1] flex flex-row justify-between items-start w-[112%] bp1920:w-auto absolute top-[167px] left-[-24px] bp768:top-[298px] bp768:left-[-43px] bp834:top-[324px] bp834:left-[-47px] bp960:top-[373px] bp960:left-[-54px] bp1280:top-[497px] bp1280:left-[-71px] bp1515:top-[588px] bp1515:left-[-85px] bp1920:top-[745px] bp1920:left-0 bp1920:right-0">
                    {/* Left Pillar Ornaments */}
                    <div className="flex flex-col items-start w-[71px] gap-[178px] bp768:w-[127px] bp768:gap-[317.916px] bp834:w-[138px] bp834:gap-[345.237px] bp960:w-[159px] bp960:gap-[397.395px] bp1280:w-[211px] bp1280:gap-[529.86px] bp1515:w-[250px] bp1515:gap-[627.14px] bp1920:w-[317px] bp1920:gap-[794.791px]">
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarLeftImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarLeftImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarLeftAltImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                    </div>

                    {/* Right Pillar Ornaments */}
                    <div className="flex flex-col items-start w-[70px] gap-[178px] bp768:w-[125px] bp768:gap-[317.916px] bp834:w-[136px] bp834:gap-[345.237px] bp960:w-[156px] bp960:gap-[397.395px] bp1280:w-[208px] bp1280:gap-[529.86px] bp1515:w-[247px] bp1515:gap-[627.14px] bp1920:w-[313px] bp1920:gap-[794.791px]">
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarRightImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarRightImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                      <div className="aspect-[0.693576] w-full overflow-visible">
                        <img src={pillarRightImg} alt="" className="block w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                </div>

        {/* Lotus Divider */ }
              <div className="z-[10] aspect-[2.54167] w-[166px] bp768:w-[296px] bp834:w-[322px] bp960:w-[371px] bp1280:w-[494px] bp1515:w-[585px] bp1920:w-[741px] overflow-visible">
                <img src={lotusDividerImg} alt="" className="block w-full h-full object-cover" />
              </div>
      </div>
        </section>
        );
}
