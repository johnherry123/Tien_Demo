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
          className="font-serif text-[15px] font-medium uppercase leading-[1.65] tracking-[0.08em] sm:text-[17px]"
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
          className="mt-7 grid grid-cols-2 gap-3 text-[13.5px] leading-[1.65] sm:gap-6 sm:text-[14.5px]"
        >
          <div>
            <p className="mb-1.5 font-serif text-[12.5px] font-medium uppercase tracking-[0.15em] text-[#525530] sm:text-[13.5px]">
              {weddingData.groom.sideLabel}
            </p>
            <p className="font-serif">{weddingData.groom.fatherName}</p>
            <p className="font-serif">{weddingData.groom.motherName}</p>
          </div>
          <div>
            <p className="mb-1.5 font-serif text-[12.5px] font-medium uppercase tracking-[0.15em] text-[#525530] sm:text-[13.5px]">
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
          <p className="font-script text-[3.4rem] leading-[1.06] sm:text-[3.9rem]">
            {weddingData.groom.shortName}
          </p>
          <p className="my-0.5 font-script-fine text-3xl leading-none text-[#525530] sm:text-4xl">
            &amp;
          </p>
          <p className="font-script text-[3.4rem] leading-[1.06] sm:text-[3.9rem]">
            {weddingData.bride.shortName}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
