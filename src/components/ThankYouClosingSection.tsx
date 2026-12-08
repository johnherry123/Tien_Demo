import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface ThankYouClosingSectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const ThankYouClosingSection: React.FC<ThankYouClosingSectionProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Lời cảm ơn và ảnh kết"
      className="relative w-full bg-white"
      style={{ height: 'calc(667.9 * var(--u))' }}
    >
      {/* Fine-art Botanical Gold & Burgundy Heart Crest */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 flex justify-center"
        style={{ top: 'calc(24 * var(--u))', zIndex: 10 }}
      >
        <svg
          viewBox="0 0 120 40"
          fill="none"
          style={{ width: 'calc(92 * var(--u))', height: 'calc(31 * var(--u))' }}
        >
          {/* Left botanical curve */}
          <path
            d="M12 22C24 22 33 19 42 15C38 22 31 26 22 25"
            stroke="#B79367"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="22" r="1.5" fill="#B79367" />
          {/* Right botanical curve */}
          <path
            d="M108 22C96 22 87 19 78 15C82 22 89 26 98 25"
            stroke="#B79367"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="112" cy="22" r="1.5" fill="#B79367" />
          {/* Delicate fine-line double heart */}
          <path
            d="M60 32C60 32 47 23.5 47 14.8C47 10.7 50.2 7.5 54.2 7.5C56.8 7.5 59 9 60 11.2C61 9 63.2 7.5 65.8 7.5C69.8 7.5 73 10.7 73 14.8C73 23.5 60 32 60 32Z"
            stroke="#8B3040"
            strokeWidth="1.4"
            fill="#FCF6EC"
          />
          <path
            d="M60 27.2C60 27.2 52 21.6 52 15.6C52 13.3 53.8 11.5 56 11.5C57.6 11.5 59.1 12.5 60 14C60.9 12.5 62.4 11.5 64 11.5C66.2 11.5 68 13.3 68 15.6C68 21.6 60 27.2 60 27.2Z"
            fill="#8B3040"
            fillOpacity="0.16"
            stroke="#B79367"
            strokeWidth="0.9"
          />
        </svg>
      </motion.div>

      {/* "Thank you" BucThu Calligraphy */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center"
        style={{
          top: 'calc(62 * var(--u))',
          zIndex: 11,
          fontFamily: '"BucThu", cursive',
          fontSize: 'calc(48 * var(--u))',
          lineHeight: 'calc(58 * var(--u))',
          color: '#525530',
          fontWeight: 400,
        }}
      >
        {weddingData.closing.title}
      </motion.p>

      {/* Delicate Champagne Gold Hairline Divider */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scaleX: 0.8 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 flex items-center justify-center"
        style={{ top: 'calc(132 * var(--u))', gap: 'calc(10 * var(--u))', zIndex: 10 }}
      >
        <span
          className="block bg-[#B79367]/55"
          style={{ width: 'calc(54 * var(--u))', height: '1px' }}
        />
        <span
          className="block rotate-45 bg-[#B79367]"
          style={{ width: 'calc(4.5 * var(--u))', height: 'calc(4.5 * var(--u))' }}
        />
        <span
          className="block bg-[#B79367]/55"
          style={{ width: 'calc(54 * var(--u))', height: '1px' }}
        />
      </motion.div>

      {/* Editorial Gratitude Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center"
        style={{
          top: 'calc(152 * var(--u))',
          left: 'calc(24 * var(--u))',
          width: 'calc(342 * var(--u))',
          zIndex: 5,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.2 * var(--u))',
          lineHeight: 'calc(19.5 * var(--u))',
          color: '#2B3045',
          fontWeight: 400,
        }}
      >
        {weddingData.closing.message}
      </motion.p>

      {/* Closing Masked Feathered Portrait */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.closing.image)}
        aria-label="Phóng to ảnh kết Minh Tiến và Lan Hương"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 'calc(258 * var(--u))',
          left: 'calc(0.6 * var(--u))',
          width: 'calc(389.2 * var(--u))',
          height: 'calc(409.9 * var(--u))',
          zIndex: 0,
          WebkitMaskImage: `url(${weddingData.ornaments.closingMask})`,
          maskImage: `url(${weddingData.ornaments.closingMask})`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      >
        <img
          src={weddingData.closing.image}
          alt="Minh Tiến và Lan Hương — Trân trọng cảm ơn"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </motion.button>
    </section>
  );
};
