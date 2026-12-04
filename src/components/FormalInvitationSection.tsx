import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

export const FormalInvitationSection: React.FC = () => {
  return (
    <section
      aria-label="Thông tin gia đình hai họ và lời mời trân trọng"
      className="bg-white px-4 pb-10 pt-2 text-center text-[#000624] sm:px-6"
    >
      <div className="mx-auto max-w-[430px]">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[14px] font-bold uppercase leading-[1.6] tracking-[0.06em] sm:text-base"
        >
          {weddingData.formalInvitation.headingLine1}
          <br />
          {weddingData.formalInvitation.headingLine2}
        </motion.h2>

        {/* Parents Two-Column Pedigree */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid grid-cols-2 gap-3 text-[12.5px] leading-[1.65] sm:gap-6 sm:text-[13.5px]"
        >
          <div>
            <p className="mb-1.5 font-serif text-xs font-bold uppercase tracking-[0.14em] text-[#525530] sm:text-[13px]">
              {weddingData.groom.sideLabel}
            </p>
            <p className="font-serif">{weddingData.groom.fatherName}</p>
            <p className="font-serif">{weddingData.groom.motherName}</p>
          </div>
          <div>
            <p className="mb-1.5 font-serif text-xs font-bold uppercase tracking-[0.14em] text-[#525530] sm:text-[13px]">
              {weddingData.bride.sideLabel}
            </p>
            <p className="font-serif">{weddingData.bride.fatherName}</p>
            <p className="font-serif">{weddingData.bride.motherName}</p>
          </div>
        </motion.div>

        {/* Calligraphic Couple Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center text-[#000624]"
        >
          <p className="font-script text-[2.75rem] leading-[1.18] sm:text-[3.2rem]">
            {weddingData.groom.shortName}
          </p>
          <p className="my-0.5 font-script-fine text-2xl text-[#525530] sm:text-3xl">&amp;</p>
          <p className="font-script text-[2.75rem] leading-[1.18] sm:text-[3.2rem]">
            {weddingData.bride.shortName}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
