import { useRef } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import BirdsCanvas from './BirdsCanvas';
import WavingFlagCanvas from './WavingFlagCanvas';
import HangingBell from './HangingBell';
import { ParallaxLayer, ScrollTargetTransform } from './ScrollMotion';

import godGaneshaImg from '../assets/god-ganesha.webp';
import skyImg from '../assets/sky.webp';
import sunImg from '../assets/sun.webp';
import mountainImg from '../assets/mountain.webp';
import cloudImg from '../assets/cloud.webp';
import bellFrameImg from '../assets/bell-frame.webp';
import bellLargeImg from '../assets/bell-large.webp';
import bellSmallImg from '../assets/bell-small.webp';
import templeImg from '../assets/temple.webp';
import flagRodImg from '../assets/flag-rod.webp';

const DETAILS_VIEWPORT = { once: true, amount: 0.15 };
const detailsTransition = (delay) => ({ type: 'spring', bounce: 0.12, delay, duration: 0.65 });

export default function HeroSection() {
  const heroBannerTargetRef = useRef(null);

  return (
    <section
      aria-label="Wedding Invitation Hero"
      className="relative w-full flex flex-col items-center overflow-visible"
    >
      {/* Details absolute layered container */}
      <div className="z-[1] flex-none w-[101%] h-[1782px] bp768:h-[3183px] bp834:h-[3456px] bp960:h-[3978px] bp1280:h-[5305px] bp1515:h-[6278px] bp1920:h-[7957px] absolute top-0 left-[-3px] bp768:left-[-5px] bp834:left-[-6px] bp960:left-[-7px] bp1280:left-[-9px] bp1515:left-[-11px] bp1920:left-[-13px] overflow-visible bg-[#f7e8d4]">
        {/* Ignore Opening Hero Banner — Scroll Target Reference for Groom / Joining / Bride */}
        <div
          ref={heroBannerTargetRef}
          aria-hidden="true"
          className="pointer-events-none z-[1] overflow-clip absolute top-[1px] left-[-22px] right-[-22px] h-[498px] bp768:top-[2px] bp768:left-[-39px] bp768:right-[-39px] bp768:h-[889px] bp834:top-[2px] bp834:left-[-43px] bp834:right-[-43px] bp834:h-[966px] bp960:top-[2px] bp960:left-[-49px] bp960:right-[-49px] bp960:h-[1112px] bp1280:top-[3px] bp1280:left-[-65px] bp1280:right-[-65px] bp1280:h-[1482px] bp1515:top-[4px] bp1515:left-[-78px] bp1515:right-[-78px] bp1515:h-[1755px] bp1920:top-[4px] bp1920:left-[-98px] bp1920:right-[-98px] bp1920:h-[2224px]"
        />

        <div className="flex flex-col justify-center items-center w-full absolute inset-y-0 left-0 overflow-visible">
          {/* Couple Name Hero Text (Foreground z-[7], above Sky/Sun/Cloud/Mountain) */}
          <div className="z-[7] flex flex-col justify-start items-center w-full h-min px-[24px] bp768:px-[42.865px] bp834:px-[46.549px] bp960:px-[53.581px] bp1280:px-[71.442px] bp1515:w-[99%] bp1515:px-[84.558px] bp1920:w-full bp1920:px-[107.163px] absolute top-[94px] bp768:top-[168px] bp834:top-[182px] bp960:top-[150px] bp1280:top-[89px] bp1515:top-[74px] bp1920:top-[114px] left-1/2 -translate-x-1/2 bp960:left-[-1px] bp960:translate-x-0 bp1280:left-1/2 bp1280:-translate-x-1/2 overflow-visible">
            <ParallaxLayer speed={20} className="z-[10] w-full">
              <ScrollTargetTransform
                targetRef={heroBannerTargetRef}
                toOpacity={0.3}
                toRotate={36}
                toScale={0.5}
                className="w-full"
              >
                <motion.p
                  initial={{ opacity: 1, rotate: 40, y: 862 }}
                  animate={{ opacity: 1, rotate: 0, y: 0 }}
                  transition={{ type: 'spring', bounce: 0.2, delay: 1, duration: 6.5 }}
                  className="w-full font-gelgira ot-features text-[3.5rem] bp1280:text-[2.75rem] bp1515:text-[2.85rem] bp1920:text-[2.25rem] leading-[1em] text-center whitespace-nowrap text-[rgba(171,86,38,0.85)] will-change-transform"
                >
                  {WEDDING_DATA.groom}
                </motion.p>
              </ScrollTargetTransform>
            </ParallaxLayer>

            <ParallaxLayer speed={30} className="z-[10] w-full">
              <ScrollTargetTransform
                targetRef={heroBannerTargetRef}
                toOpacity={0.3}
                toRotate={-36}
                toScale={0.5}
                className="w-full"
              >
                <motion.p
                  initial={{ opacity: 1, rotate: 33, y: 785 }}
                  animate={{ opacity: 1, rotate: 0, y: 0 }}
                  transition={{ type: 'spring', bounce: 0.2, delay: 1, duration: 6.7 }}
                  className="w-full font-omeliana ot-features text-[1.75rem] bp1280:text-[1.45rem] bp1515:text-[1.5rem] bp1920:text-[1.25rem] leading-[1em] text-center whitespace-nowrap text-[rgba(171,86,38,0.85)] will-change-transform"
                >
                  {WEDDING_DATA.joiningHero}
                </motion.p>
              </ScrollTargetTransform>
            </ParallaxLayer>

            <ParallaxLayer speed={40} className="z-[10] w-full">
              <ScrollTargetTransform
                targetRef={heroBannerTargetRef}
                toOpacity={0.3}
                toRotate={-36}
                toScale={0.5}
                className="w-full"
              >
                <motion.p
                  initial={{ opacity: 1, rotate: -40, y: 864 }}
                  animate={{ opacity: 1, rotate: 0, y: 0 }}
                  transition={{ type: 'spring', bounce: 0.2, delay: 1, duration: 6.5 }}
                  className="w-full font-gelgira ot-features text-[3.5rem] bp1280:text-[2.75rem] bp1515:text-[2.85rem] bp1920:text-[2.25rem] leading-[1em] text-center whitespace-nowrap text-[rgba(171,86,38,0.85)] will-change-transform"
                >
                  {WEDDING_DATA.bride}
                </motion.p>
              </ScrollTargetTransform>
            </ParallaxLayer>
          </div>

          {/* Invitation Details */}
          <div className="z-[10] flex flex-col justify-start items-center w-full h-min absolute left-0 top-[920px] px-[64px] pb-[24px] bp768:top-[1643px] bp768:gap-[46px] bp768:px-[114.307px] bp768:pb-[136px] bp834:top-[1784px] bp834:gap-[7.758px] bp834:px-[124.13px] bp834:pb-[46.549px] bp960:top-[1934px] bp960:gap-[51px] bp960:px-[142.884px] bp960:pb-[53.581px] bp1280:top-[2299px] bp1280:gap-[11.907px] bp1280:px-[190.512px] bp1280:pb-[71.442px] bp1515:top-[2731px] bp1515:left-1/2 bp1515:-translate-x-1/2 bp1515:gap-[55px] bp1515:px-[225.488px] bp1515:pb-0 bp1920:top-[3358px] bp1920:left-0 bp1920:translate-x-0 bp1920:gap-[17.86px] bp1920:px-[285.767px] bp1920:pb-[73px] overflow-visible">
            {/* God Details */}
            <div className="flex flex-col justify-start items-center w-full h-min gap-[3px] pb-[4px] bp768:gap-[5.358px] bp768:pb-0 bp834:gap-[5.819px] bp834:py-[12px] bp960:gap-[6.698px] bp960:py-0 bp1280:gap-[8.93px] bp1515:gap-[10.57px] bp1920:gap-[13.395px] overflow-visible">
              <ParallaxLayer speed={120}>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.05)}
                  className="font-devanagari text-[0.75rem] leading-[1.2em] text-[#a95820] h-[25px] bp768:h-[30px] bp834:h-[33px] bp960:h-[38px] bp1280:h-[50px] bp1515:h-[59px] bp1920:h-[75px] flex items-end whitespace-pre"
                >
                  {WEDDING_DATA.ganeshaTitle}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.05)}
                  className="relative z-[10] aspect-[0.725922] w-[55px] bp768:w-[84px] bp834:w-[91px] bp960:w-[105px] bp1280:w-[140px] bp1515:w-[166px] bp1920:w-[210px] overflow-visible"
                >
                  <img
                    src={godGaneshaImg}
                    alt="Lord Ganesha"
                    className="block w-full h-full object-cover object-center"
                  />
                </motion.div>
              </ParallaxLayer>

              <ParallaxLayer speed={120}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.05)}
                  className="flex flex-col justify-center items-center h-[39px] bp768:h-[56px] bp834:h-[61px] bp960:h-[70px] bp1280:h-[93px] bp1515:h-[110px] bp1920:h-[139px] whitespace-pre"
                >
                  {WEDDING_DATA.shlokaLines.map((line, i) => (
                    <p
                      key={i}
                      className="font-tiro ot-features text-[0.75rem] leading-[1.2em] text-center text-[#a9591f]"
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              </ParallaxLayer>
            </div>

            {/* Family Details */}
            <div className="flex flex-col justify-evenly items-center w-full max-w-[290px] bp768:max-w-[517.953px] bp834:max-w-[562.465px] bp960:max-w-[647.442px] bp1280:max-w-[863.256px] bp1515:max-w-[1021.74px] bp1920:max-w-[1294.88px] h-[379px] bp768:h-[673px] bp834:h-[869px] bp960:h-[842px] bp1280:h-[1051px] bp1515:h-[1421px] bp1920:h-[1789px] overflow-visible">
              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.15)}
                  className="w-full font-minion-bold ot-features text-[0.8125rem] leading-[1.2em] text-center text-[#5f250f]"
                >
                  {WEDDING_DATA.heavenlyHeading}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.15)}
                  className="w-full flex flex-col gap-[2px]"
                >
                  {WEDDING_DATA.heavenlyNames.map((name, i) => (
                    <p
                      key={i}
                      className="font-minion-medium ot-features text-[0.75rem] leading-[1.2em] text-center text-[#aa581d]"
                    >
                      {name}
                    </p>
                  ))}
                </motion.div>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.2)}
                  className="w-full font-minion-medium ot-features text-[0.875rem] leading-[1.2em] text-center text-[#5f250f]"
                >
                  {WEDDING_DATA.invitationIntro[0]}
                  <br />
                  {WEDDING_DATA.invitationIntro[1]}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.25)}
                  className="w-full font-gelgira ot-features text-[3.25rem] leading-[1em] text-center whitespace-nowrap text-[#b5551d]"
                >
                  {WEDDING_DATA.groom}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.25)}
                  className="w-full font-minion-regular ot-features text-[0.75rem] leading-[1.2em] text-center text-[#8f4114]"
                >
                  {WEDDING_DATA.groomParents}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.3)}
                  className="w-full font-carattere ot-features text-[1.85rem] leading-[0.8em] text-center text-[#c97340]"
                >
                  {WEDDING_DATA.joiningFamily}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.35)}
                  className="w-full font-gelgira ot-features text-[3.25rem] leading-[1em] text-center whitespace-nowrap text-[#b5551d]"
                >
                  {WEDDING_DATA.bride}
                </motion.p>
              </ParallaxLayer>

              <ParallaxLayer speed={120} className="z-[10] w-full">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={DETAILS_VIEWPORT}
                  transition={detailsTransition(0.45)}
                  className="w-full"
                >
                  {WEDDING_DATA.brideParents.map((line, i) => (
                    <p
                      key={i}
                      className="font-minion-regular ot-features text-[0.75rem] leading-[1.2em] text-center text-[#8f4114]"
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              </ParallaxLayer>
            </div>
          </div>
        </div>

        {/* Sky, Cloud, Sun, Birds & Bells */}
        <div className="flex flex-col justify-start items-start w-full h-full absolute top-0 left-0 overflow-visible">
          {/* Sky */}
          <div className="z-[1] absolute top-[-1px] bp768:top-[-2px] bp834:top-[-2px] bp960:top-[-2px] bp1280:top-[-3px] bp1515:top-[-544px] bp1920:top-[-764px] left-0 right-0 h-[802px] bp768:h-[1432px] bp834:h-[1556px] bp960:h-[1791px] bp1280:h-[1124px] bp1515:h-[2826px] bp1920:h-[3581px] overflow-visible">
            <img src={skyImg} alt="" className="block w-full h-full object-cover object-center" />
          </div>

          {/* Sun (Parallax speed 170 + scale 1 -> 1.5, y 688 -> 0) */}
          <div className="z-[3] absolute left-[43%] -translate-x-1/2 top-[302px] h-[149px] bp768:top-[539px] bp768:h-[266px] bp834:top-[586px] bp834:h-[289px] bp960:top-[674px] bp960:h-[333px] bp1280:top-[899px] bp1280:h-[444px] bp1515:top-[524px] bp1515:h-[525px] bp1920:top-[588px] bp1920:h-[666px] aspect-[1.17994/1] w-auto overflow-visible">
            <ParallaxLayer speed={170} className="w-full h-full">
              <motion.div
                initial={{ opacity: 1, scale: 1, y: 688 }}
                animate={{ opacity: 1, scale: 1.5, y: 0 }}
                transition={{ type: 'spring', bounce: 0.2, delay: 1.1, duration: 2.7 }}
                className="w-full h-full will-change-transform"
              >
                <img src={sunImg} alt="" className="block w-full h-full object-contain object-center" />
              </motion.div>
            </ParallaxLayer>
          </div>

          {/* Mountain (Parallax speed 150 + y 688 -> 0) */}
          <div className="z-[5] aspect-[1.01036] w-full h-auto absolute left-0 top-[336px] bp768:top-[600px] bp834:top-[652px] bp960:top-[750px] bp1280:top-[570px] bp1280:left-1/2 bp1280:-translate-x-1/2 bp1515:top-[644px] bp1515:left-1/2 bp1515:-translate-x-1/2 bp1920:top-[740px] bp1920:left-0 bp1920:translate-x-0 overflow-visible">
            <ParallaxLayer speed={150} className="w-full h-full">
              <motion.div
                initial={{ opacity: 1, y: 688 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0, delay: 0.3, duration: 2 }}
                className="w-full h-full will-change-transform"
              >
                <img src={mountainImg} alt="" className="block w-full h-full object-cover object-center" />
              </motion.div>
            </ParallaxLayer>
          </div>

          {/* Cloud (Background z-[4] behind foreground text, softened opacity) */}
          <div className="z-[4] aspect-[1.23967] h-auto absolute left-0 top-[90px] right-[-1px] bp768:top-[161px] bp768:right-[-2px] bp834:top-[175px] bp834:right-[-2px] bp960:top-[201px] bp960:right-[-2px] bp1280:top-[98px] bp1280:right-[-3px] bp1515:top-[-223px] bp1515:right-[-4px] bp1920:top-[-358px] bp1920:right-[-4px] overflow-visible pointer-events-none">
            <ParallaxLayer speed={170} className="w-full h-full">
              <motion.div
                initial={{ opacity: 0.85, y: 864 }}
                animate={{ opacity: 0.85, y: 0 }}
                transition={{ type: 'spring', bounce: 0.2, delay: 0.4, duration: 3.5 }}
                className="w-full h-full will-change-transform"
              >
                <img src={cloudImg} alt="" className="block w-full h-full object-cover object-center" />
              </motion.div>
            </ParallaxLayer>
          </div>

          {/* Animated Birds */}
          <div className="z-[2] w-full h-[28%] absolute left-0 top-[-1px] bp768:top-[-2px] bp834:top-[-2px] bp960:top-[-2px] bp1280:top-[-3px] bp1515:top-[-544px] bp1920:top-[-764px]">
            <BirdsCanvas />
          </div>

          {/* Bell Frame */}
          <motion.div
            initial={{ opacity: 1, scale: 2.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', bounce: 0, delay: 0.1, duration: 2.5 }}
            className="pointer-events-none z-[8] aspect-[3.16946/1] h-auto absolute top-0 left-[-6px] right-[-6px] bp768:left-[-11px] bp768:right-[-11px] bp834:left-[-12px] bp834:right-[-11px] bp960:left-0 bp960:right-0 bp1280:left-0 bp1280:right-auto bp1280:w-full bp1280:h-[412px] bp1515:top-[-4px] bp1515:left-0 bp1515:right-auto bp1515:w-full bp1515:h-[487px] bp1920:left-0 bp1920:right-auto bp1920:w-full bp1920:h-[616px] overflow-visible will-change-transform"
          >
            <img src={bellFrameImg} alt="" className="block w-full h-full object-contain object-center" />
          </motion.div>

          {/* Hanging Bells 1-4 */}
          <HangingBell
            src={bellLargeImg}
            swayDelay={0}
            className="z-[9] absolute w-[52px] h-[181px] top-[-1px] left-[calc(83.59%-26px)] bp768:w-[93px] bp768:h-[323px] bp768:top-[-2px] bp768:left-[calc(83.59%-46.437px)] bp834:w-[101px] bp834:h-[351px] bp834:top-[-2px] bp834:left-[calc(83.59%-50.428px)] bp960:w-[116px] bp960:h-[248px] bp960:top-[-2px] bp960:left-[calc(83.6251%-58px)] bp1280:w-[155px] bp1280:h-[238px] bp1280:top-[7px] bp1280:left-auto bp1280:right-[84px] bp1515:w-[183px] bp1515:h-[335px] bp1515:top-[-4px] bp1515:left-[calc(83.6162%-91.5px)] bp1920:w-[232px] bp1920:h-[424px] bp1920:top-[-4px] bp1920:left-auto bp1920:right-[203px]"
          />
          <HangingBell
            src={bellLargeImg}
            swayDelay={0.8}
            className="z-[9] absolute w-[43px] h-[181px] top-[-1px] left-[36px] bp768:w-[77px] bp768:h-[323px] bp768:top-[-2px] bp768:left-[64px] bp834:w-[83px] bp834:h-[351px] bp834:top-[-2px] bp834:left-[70px] bp960:w-[96px] bp960:h-[248px] bp960:top-[-2px] bp960:left-[80px] bp1280:w-[128px] bp1280:h-[238px] bp1280:top-[7px] bp1280:left-[67px] bp1515:w-[151px] bp1515:h-[319px] bp1515:top-[-4px] bp1515:left-[127px] bp1920:w-[192px] bp1920:h-[404px] bp1920:top-[-4px] bp1920:left-[160px]"
          />
          <HangingBell
            src={bellSmallImg}
            swayDelay={1.5}
            className="z-[9] absolute w-[37px] h-[137px] top-0 left-[12px] bp768:w-[66px] bp768:h-[245px] bp768:left-[21px] bp834:w-[72px] bp834:h-[266px] bp834:left-[23px] bp960:w-[83px] bp960:h-[306px] bp960:left-[27px] bp1280:w-[110px] bp1280:h-[286px] bp1515:w-[130px] bp1515:h-[382px] bp1515:left-[42px] bp1920:w-[166px] bp1920:h-[474px] bp1920:left-[53px]"
          />
          <HangingBell
            src={bellSmallImg}
            swayDelay={2.2}
            className="z-[9] absolute w-[46px] h-[121px] top-[15px] left-[calc(89.49%-23px)] bp768:w-[82px] bp768:h-[216px] bp768:top-[27px] bp768:left-[calc(89.49%-41.079px)] bp834:w-[89px] bp834:h-[235px] bp834:top-[29px] bp834:left-[calc(89.49%-44.6095px)] bp960:w-[103px] bp960:h-[270px] bp960:top-[33px] bp960:left-[calc(89.49%-51.349px)] bp1280:w-[137px] bp1280:h-[286px] bp1280:top-0 bp1280:left-auto bp1280:right-[38px] bp1515:w-[162px] bp1515:h-[382px] bp1515:top-0 bp1515:left-auto bp1515:right-[80px] bp1920:w-[205px] bp1920:h-[474px] bp1920:top-0 bp1920:left-auto bp1920:right-[102px]"
          />
        </div>

        {/* Temple Background, Flag & Rod */}
        <div className="flex flex-col justify-start items-start w-full h-full absolute top-0 left-0 overflow-visible">
          {/* Temple (Parallax speed 120 + y 375 -> 0) */}
          <div className="pointer-events-none z-[9] aspect-[0.274386] h-auto absolute top-[348px] left-[-1px] right-[-1px] bp768:top-[622px] bp768:left-[-2px] bp768:right-[-2px] bp834:top-[675px] bp834:left-[-2px] bp834:right-[-2px] bp960:top-[657px] bp960:left-[-2px] bp960:right-[-2px] bp1280:top-[586px] bp1280:left-[-3px] bp1280:right-[-3px] bp1515:top-[686px] bp1515:left-[-4px] bp1515:right-[-4px] bp1920:top-[794px] bp1920:left-[-5px] bp1920:right-[-4px] overflow-visible">
            <ParallaxLayer speed={120} className="w-full h-full">
              <motion.div
                initial={{ opacity: 1, y: 375 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0, delay: 0.1, duration: 2 }}
                className="w-full h-full will-change-transform"
              >
                <img src={templeImg} alt="Temple architecture" className="block w-full h-full object-contain object-center" />
              </motion.div>
            </ParallaxLayer>
          </div>

          {/* Flag (Parallax speed 110 + scale 1 -> 0.7, y 608 -> 0) */}
          <div className="z-[7] w-[12%] h-auto absolute left-[54%] -translate-x-1/2 top-[313px] bp768:top-[559px] bp834:top-[607px] bp960:top-[609px] bp1280:top-[482px] bp1515:top-[563px] bp1920:top-[638px]">
            <ParallaxLayer speed={110} className="w-full h-full">
              <motion.div
                initial={{ opacity: 0.2, scale: 1, y: 608 }}
                animate={{ opacity: 1, scale: 0.7, y: 0 }}
                transition={{ type: 'spring', bounce: 0, delay: 0.7, duration: 2.6 }}
                className="w-full h-full will-change-transform"
              >
                <WavingFlagCanvas />
              </motion.div>
            </ParallaxLayer>
          </div>

          {/* Flag Rod (Parallax speed 110 + y 608 -> 0) */}
          <div className="z-[7] absolute w-[58px] h-[61px] top-[316px] left-[calc(50.11%-29px)] bp768:w-[104px] bp768:h-[109px] bp768:top-[564px] bp768:left-[calc(50.11%-51.7955px)] bp834:w-[112px] bp834:h-[118px] bp834:top-[613px] bp834:left-[calc(50.11%-56.2465px)] bp960:w-[129px] bp960:h-[136px] bp960:top-[615px] bp960:left-[calc(50.1545%-64.744px)] bp1280:w-[173px] bp1280:h-[182px] bp1280:top-[491px] bp1280:left-[calc(50.0773%-86.3255px)] bp1515:w-[204px] bp1515:h-[215px] bp1515:top-[573px] bp1515:left-[calc(50.1305%-102.175px)] bp1920:w-[259px] bp1920:h-[272px] bp1920:top-[651px] bp1920:left-[calc(50.103%-129.489px)]">
            <ParallaxLayer speed={110} className="w-full h-full">
              <motion.div
                initial={{ opacity: 0.2, y: 608 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0, delay: 0.7, duration: 2.6 }}
                className="w-full h-full will-change-transform"
              >
                <img src={flagRodImg} alt="" className="block w-full h-full object-contain object-center" />
              </motion.div>
            </ParallaxLayer>
          </div>
        </div>
      </div>

      {/* Adjust Peacock Spacer */}
      <div className="pointer-events-none flex-none w-full h-[911px] bp768:h-[1577px] bp834:h-[1819px] bp960:h-[1635px] bp1280:h-[1933px] bp1515:h-[2687px] bp1920:h-[3247px] relative" />
    </section>
  );
}
