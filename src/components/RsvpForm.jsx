import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import rsvpDividerImg from '../assets/rsvp-divider.webp';

export default function RsvpForm() {
  return (
    <div className="z-[1] flex flex-col justify-start items-center w-full h-min gap-[24px] px-[24px] bp768:gap-[42.865px] bp768:px-[42.865px] bp834:gap-[46.549px] bp834:px-[46.549px] bp960:gap-[53.581px] bp960:px-[53.581px] bp1280:gap-[71.442px] bp1280:px-[71.442px] bp1515:gap-[84.558px] bp1515:px-[84.558px] bp1920:gap-[199px] bp1920:px-[107.163px]">
      {/* Top Design Divider */}
      <div className="aspect-[6.1] w-full bp1280:w-[569px] bp1515:w-1/2 bp1920:w-1/2 rotate-180 overflow-visible">
        <img src={rsvpDividerImg} alt="" className="block w-full h-full object-cover" />
      </div>

      {/* Blessings & Invitation Note */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 56 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], delay: 0.3, duration: 1.4 }}
        className="z-[10] w-full bp1280:w-[560px] bp1515:w-[52%] bp1920:w-[44%] will-change-transform"
      >
        <div className="w-full py-[28px] px-[24px] rounded-[20px] bg-white/80 border border-[#e8c089]/60 shadow-sm flex flex-col items-center text-center gap-[12px]">
          <p className="font-carattere ot-features text-[28px] leading-[1em] text-[#c97340]">
            With Love &amp; Gratitude
          </p>

          <h3 className="font-minion-semibold ot-features text-[21px] leading-[1.25em] text-[#5f250f]">
            Your Presence Is Our Greatest Blessing
          </h3>

          <p className="font-minion-medium ot-features text-[15px] leading-[1.5em] text-[#6e3704]/90 max-w-[440px]">
            As {WEDDING_DATA.groom} &amp; {WEDDING_DATA.bride} begin their sacred journey together on
            1st March 2027, your warm wishes, laughter, and blessings are the most cherished gifts we
            could ask for. Come celebrate, dine, and dance the night away with our families.
          </p>

          <p className="font-minion-semibold ot-features text-[13px] tracking-[0.08em] uppercase text-[#ab5626] mt-[2px]">
            Awaiting Your Warm Blessings &bull; Save the Date
          </p>
        </div>
      </motion.div>

      {/* Bottom Design Divider */}
      <div className="aspect-[6.1] w-full bp1280:w-[570px] bp1515:w-1/2 bp1920:w-1/2 overflow-visible">
        <img src={rsvpDividerImg} alt="" className="block w-full h-full object-cover" />
      </div>
    </div>
  );
}
