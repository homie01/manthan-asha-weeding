import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import elephantBgImg from '../assets/elephant-bg.webp';
import countdownDividerImg from '../assets/countdown-divider.webp';

const SECTION_VIEWPORT = { once: true, amount: 0 };
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const sectionReveal = (delay) => ({
  initial: { opacity: 0, scale: 0.94, y: 56 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: SECTION_VIEWPORT,
  transition: { type: 'tween', ease: EASE_OUT_EXPO, delay, duration: 1.4 },
});

function getTimeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(WEDDING_DATA.targetDateISO));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(WEDDING_DATA.targetDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <div className="relative z-[1] flex flex-col justify-start items-center w-full min-h-[540px] gap-[16px] px-[24px] pb-[240px] bp768:gap-[21.433px] bp768:min-h-[964.465px] bp768:px-[42.865px] bp768:pb-[428.651px] bp834:gap-[23.274px] bp834:min-h-[1047.35px] bp834:px-[46.549px] bp834:pb-[465.488px] bp960:gap-[26.791px] bp960:min-h-[1205.58px] bp960:px-[53.581px] bp960:pb-[535.814px] bp1280:gap-[35.721px] bp1280:min-h-[1607.44px] bp1280:px-[71.442px] bp1280:pb-[714.419px] bp1515:gap-[66px] bp1515:min-h-[1902.56px] bp1515:px-[84.558px] bp1515:pb-[845.581px] bp1920:gap-[94px] bp1920:min-h-[2411.16px] bp1920:px-[107.163px] bp1920:pb-[1071.63px] overflow-clip">
      {/* Elephant Background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={elephantBgImg}
          alt=""
          className="block w-full h-full object-cover object-bottom"
        />
      </div>

      {/* Heading */}
      <motion.h2
        {...sectionReveal(0)}
        className="z-[3] w-full max-w-[260px] bp768:max-w-[464.372px] bp834:max-w-[504.279px] bp960:max-w-[580.465px] bp1280:max-w-[773.953px] bp1515:max-w-[916.047px] bp1920:max-w-[1160.93px] font-minion-semibold ot-features text-[1.5rem] leading-[1.2em] text-center text-[#6e3704] will-change-transform"
      >
        The Countdown
        <br />
        to forever begins
      </motion.h2>

      {/* Sub Text */}
      <motion.p
        {...sectionReveal(0.15)}
        className="z-[3] w-full max-w-[260px] bp768:max-w-[464.372px] bp834:max-w-[504.279px] bp960:max-w-[580.465px] bp1280:max-w-[773.953px] bp1515:max-w-[916.047px] bp1920:max-w-[1160.93px] font-minion-medium ot-features text-[0.8125rem] leading-[1.2em] text-center text-[#6e3704] will-change-transform"
      >
        Our families are excited that you are able to
        <br />
        join us in celebrating what we hope will be one{' '}
        <br />
        of the happiest days of our lives
      </motion.p>

      {/* Countdown Divider */}
      <motion.div
        {...sectionReveal(0.3)}
        className="z-[3] aspect-[17.8235] w-[214px] bp768:w-[382px] bp834:w-[415px] bp960:w-[478px] bp1280:w-[637px] bp1515:w-[754px] bp1920:w-[956px] overflow-visible will-change-transform"
      >
        <img src={countdownDividerImg} alt="" className="block w-full h-full object-cover" />
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        {...sectionReveal(0.45)}
        className="z-[3] w-auto h-auto flex justify-center items-start gap-[24px] bp768:gap-[39px] bp1280:gap-[52px] bp1515:gap-[64px] bp1920:gap-[80px] text-[#dda45d] font-inter font-bold will-change-transform"
      >
        {units.map((unit) => (
          <div key={unit.label} className="flex flex-col items-center">
            <div className="flex justify-center">
              {unit.value.split('').map((digit, idx) => (
                <div
                  key={idx}
                  className="relative h-[45px] w-[26px] bp960:h-[68px] bp960:w-[40px] bp1280:h-[82px] bp1280:w-[48px] bp1515:h-[96px] bp1515:w-[56px] bp1920:h-[120px] bp1920:w-[70px] overflow-hidden flex justify-center items-center"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={digit}
                      initial={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
                      animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
                      transition={{ type: 'spring', stiffness: 450, damping: 35, mass: 1 }}
                      className="absolute text-[41px] bp960:text-[62px] bp1280:text-[74px] bp1515:text-[86px] bp1920:text-[108px] leading-none text-[#dda45d] font-inter font-bold"
                    >
                      {digit}
                    </motion.span>
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <div className="text-[10px] bp960:text-[14px] bp1280:text-[16px] bp1515:text-[18px] bp1920:text-[22px] font-semibold tracking-[1px] uppercase mt-[6px] text-center text-[#888888] font-inter">
              {unit.label}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
