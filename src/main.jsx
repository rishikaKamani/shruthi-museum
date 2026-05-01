import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Camera, Heart, Sparkles, Gift, Mic2, Crown, Clock, Award, Star, Mail } from 'lucide-react';
import './styles.css';
import { bestie, gallery, memoryBox, reasons, openWhenLetters, certificateQualities, birthdayMessage, quizQuestions } from './data';

/* ANIMATION VARIANTS */
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};
const popIn = {
  hidden: { opacity: 0, scale: 0.82, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } },
};
const slideLeft = {
  hidden: { opacity: 0, x: -60, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const slideRight = {
  hidden: { opacity: 0, x: 60, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const staggerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
};
const stampIn = {
  hidden: { opacity: 0, scale: 1.18, rotate: -3 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 200, damping: 18, delay: 0.15 } },
};

/* COUNTDOWN HOOK */
function useCountdown(target) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const gap = Math.max(new Date(target).getTime() - Date.now(), 0);
      setTime({
        days:    Math.floor(gap / 86400000),
        hours:   Math.floor((gap / 3600000) % 24),
        minutes: Math.floor((gap / 60000) % 60),
        seconds: Math.floor((gap / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

/* FLOATING DECOR */
const DECOR_ITEMS = [
  { e: '🌸', s: 18 }, { e: '✦', s: 22 }, { e: '💜', s: 20 },
  { e: '🌷', s: 18 }, { e: '✧', s: 16 }, { e: '🐚', s: 20 },
  { e: '⭐', s: 18 }, { e: '🌿', s: 20 }, { e: '♡', s: 22 },
  { e: '✨', s: 18 }, { e: '🪷', s: 20 }, { e: '🌙', s: 18 },
];

function FloatingDecor() {
  return (
    <div className="decor-layer" aria-hidden="true">
      {DECOR_ITEMS.map((d, i) => (
        <motion.span
          key={i}
          className="floaty"
          style={{ fontSize: d.s }}
          animate={{ y: [0, -22, -8, 0], rotate: [0, 10, -6, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 8 + (i % 4), delay: -(i * 0.7), repeat: Infinity, ease: 'easeInOut' }}
        >
          {d.e}
        </motion.span>
      ))}
    </div>
  );
}

/* SPARKLE BURST */
function SparkleBurst({ count = 6, color = '#c9a84c', active = false }) {
  if (!active) return null;
  return (
    <div className="sparkle-burst" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const angle = (360 / count) * i;
        return (
          <motion.span
            key={i}
            className="sparkle-dot"
            style={{ background: color }}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], x: Math.cos((angle * Math.PI) / 180) * 30, y: Math.sin((angle * Math.PI) / 180) * 30 }}
            transition={{ duration: 0.65, delay: i * 0.04, ease: 'easeOut' }}
          />
        );
      })}
    </div>
  );
}

/* SECTION TITLE */
function SectionTitle({ icon: Icon, kicker, title, children }) {
  return (
    <motion.div
      className="section-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={staggerContainer}
    >
      <motion.div className="kicker" variants={fadeUp}><Icon size={15} /> {kicker}</motion.div>
      <motion.h2 variants={fadeUp}>{title}</motion.h2>
      {children && <motion.p variants={fadeUp}>{children}</motion.p>}
    </motion.div>
  );
}

/* HERO */
const HERO_WORDS = ['The', 'Shruthi', 'Museum'];

function Hero() {
  return (
    <section className="hero" id="top">
      <FloatingDecor />
      <motion.div
        className="hero-card"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="badge"
          initial={{ opacity: 0, y: -16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 240, damping: 20 }}
        >
          <Crown size={14} /> Birthday Exhibit · May 19
        </motion.div>

        <h1 className="hero-h1" aria-label={bestie.museumTitle}>
          {HERO_WORDS.map((word, wi) => (
            <motion.span
              key={wi}
              className="hero-word"
              initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5 + wi * 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}{wi < HERO_WORDS.length - 1 ? '\u00a0' : ''}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
        >
          {bestie.subtitle}
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.a
            href="#gallery"
            className="btn-primary"
            whileHover={{ scale: 1.06, boxShadow: '0 0 32px rgba(155,89,182,0.55)' }}
            whileTap={{ scale: 0.96 }}
          >
            <Sparkles size={16} /> Enter the Museum
          </motion.a>
          <motion.a
            href="#surprise"
            className="btn-ghost"
            whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.92)' }}
            whileTap={{ scale: 0.96 }}
          >
            💜 Final Cry Button
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* COUNTDOWN */
function Countdown() {
  const t = useCountdown(bestie.birthday);
  const controls = useAnimation();
  const ref = useRef(null);

  return (
    <section className="section compact" ref={ref}>
      <SectionTitle icon={Clock} kicker="Countdown" title="Until the world celebrates Shruthi again" />
      <motion.div
        className="count-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={staggerContainer}
      >
        {Object.entries(t).map(([k, v], i) => (
          <motion.div
            className="count-card"
            key={k}
            variants={popIn}
            whileHover={{ y: -8, scale: 1.06, boxShadow: '0 20px 50px rgba(108,52,131,0.28)' }}
          >
            <div className="count-sparkle-wrap">
              <strong>{String(v).padStart(2, '0')}</strong>
            </div>
            <span>{k}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* GALLERY */
const rotations = [-3, 2, -1.5, 3, -2, 1];
const dropDelays = [0, 0.12, 0.22, 0.08, 0.18, 0.28];

function Gallery() {
  return (
    <section className="section lavender-bg" id="gallery">
      <SectionTitle icon={Camera} kicker="Gallery" title="The Evidence Wall" />
      <div className="gallery-grid">
        {gallery.map((item, i) => (
          <motion.figure
            className="polaroid"
            key={item.caption}
            initial={{ opacity: 0, y: -60, rotate: rotations[i] * 2, scale: 0.88 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i], scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: dropDelays[i], type: 'spring', stiffness: 180, damping: 20 }}
            whileHover={{
              rotate: 0, scale: 1.06, y: -10, zIndex: 10,
              boxShadow: '0 32px 70px rgba(108,52,131,0.28)',
            }}
          >
            <img src={item.src} alt={`Memory ${i + 1}`} />
            <figcaption>{item.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   MEMORY DRAWER — VINTAGE CHEST
══════════════════════════════════════════ */

/* Pre-computed dust mote positions — never recalculated on re-render */
const DUST_MOTES = Array.from({ length: 22 }, (_, i) => {
  const seed = i * 137.508;
  return {
    x: Math.cos(seed) * (45 + (i % 5) * 16),
    y: -(30 + (i % 6) * 20),
    size: 3 + (i % 3) * 2,
    color: i % 3 === 0
      ? 'rgba(201,168,76,0.7)'
      : i % 2 === 0
      ? 'rgba(234,219,200,0.8)'
      : 'rgba(139,94,60,0.5)',
    dur: 1.5 + (i % 4) * 0.3,
    delay: i * 0.055,
  };
});

function DustMote({ mote }) {
  return (
    <motion.span
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '18%',
        left: '50%',
        width: mote.size,
        height: mote.size,
        borderRadius: '50%',
        background: mote.color,
        pointerEvents: 'none',
        zIndex: 30,
      }}
      initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
      animate={{ opacity: [0, 0.95, 0], x: mote.x, y: mote.y, scale: [0, 1, 0.3] }}
      transition={{ duration: mote.dur, delay: mote.delay, ease: 'easeOut' }}
    />
  );
}

/* Washi tape colours per card — stable, index-based */
const WASHI_COLORS = [
  'rgba(201,168,76,0.65)',
  'rgba(155,89,182,0.45)',
  'rgba(234,219,200,0.8)',
  'rgba(139,94,60,0.5)',
  'rgba(201,168,76,0.5)',
  'rgba(92,58,33,0.4)',
];

/* Single vintage memory card — entrance runs once, no looping body animations */
function VintageMemoryCard({ item, index }) {
  const washiColor = WASHI_COLORS[index % WASHI_COLORS.length];
  return (
    <motion.div
      className="vmc-card"
      style={{ '--vmc-rot': `${item.rot}deg` }}
      initial={{ opacity: 0, y: 50, rotate: item.rot * 2, scale: 0.82 }}
      animate={{ opacity: 1, y: 0, rotate: item.rot, scale: 1 }}
      transition={{ delay: 0.25 + index * 0.1, type: 'spring', stiffness: 200, damping: 22 }}
      whileHover={{
        rotate: 0, scale: 1.05, y: -12, zIndex: 30,
        boxShadow: '0 28px 64px rgba(92,58,33,0.42), 0 0 0 1px rgba(201,168,76,0.25)',
      }}
    >
      {/* paper grain overlay */}
      <div className="vmc-grain" aria-hidden="true" />
      {/* washi tape */}
      <div className="vmc-washi" style={{ background: washiColor }} aria-hidden="true" />
      {/* corner flower */}
      <span className="vmc-corner-decor" aria-hidden="true">🌸</span>
      {/* number stamp */}
      <div className="vmc-stamp"><span>{String(item.id).padStart(2, '0')}</span></div>
      {/* title */}
      <h3 className="vmc-title">{item.title}</h3>
      {/* ink divider */}
      <div className="vmc-divider" aria-hidden="true" />
      {/* ruled lines */}
      <div className="vmc-lines" aria-hidden="true" />
      {/* body */}
      <p className="vmc-text">{item.text}</p>
      {/* sticker — gentle float only, no hover loop */}
      <span className="vmc-sticker" aria-hidden="true">{item.sticker}</span>
      {/* torn edge */}
      <div className="vmc-torn" aria-hidden="true" />
    </motion.div>
  );
}

/* The main Vintage Memory Box section */
function MemoryBox() {
  const [open, setOpen]         = useState(false);
  const [showDust, setShowDust] = useState(false);
  const [revealed, setRevealed] = useState(0); // how many cards are visible

  // Stable ref so the float animation target never changes after open
  const hasOpened = useRef(false);

  const handleOpen = () => {
    if (hasOpened.current) return;
    hasOpened.current = true;
    setOpen(true);
    setShowDust(true);
    // hide dust after it finishes
    setTimeout(() => setShowDust(false), 2400);
    // reveal first card after lid opens
    setTimeout(() => setRevealed(1), 900);
  };

  const handleRevealNext = () => {
    setRevealed(prev => Math.min(prev + 1, memoryBox.length));
  };

  const allRevealed = revealed >= memoryBox.length;

  return (
    <section className="section vmb-section" id="memories">
      <SectionTitle icon={Star} kicker="Memory Box" title="Handle with care: our memories">
        These are not just memories… these are little pieces of us.
      </SectionTitle>

      {/* ── THE BOX STAGE ── */}
      <div className="vmb-stage">
        {/* Section entrance — fires once when scrolled into view */}
        <motion.div
          className="vmb-box-wrap"
          initial={{ opacity: 0, y: 48, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Inner wrapper handles the idle float — stops when open */}
          <motion.div
            animate={open ? { y: 0, rotate: 0 } : { y: [0, -5, 0], rotate: [0, 0.3, -0.3, 0] }}
            transition={open
              ? { duration: 0 }
              : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'relative' }}
          >
            {/* dust motes — rendered only while showDust is true */}
            {showDust && DUST_MOTES.map((mote, i) => (
              <DustMote key={i} mote={mote} />
            ))}

            {/* ── LID ── */}
            <motion.div
              className="vmb-lid"
              animate={open ? { rotateX: -118, y: -6 } : { rotateX: 0, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            >
              <div className="vmb-lid-top">
                <div className="vmb-lid-worn" aria-hidden="true" />
                <div className="vmb-hinges" aria-hidden="true">
                  <div className="vmb-hinge" />
                  <div className="vmb-hinge" />
                  <div className="vmb-hinge" />
                </div>
                <div className="vmb-lid-washi" aria-hidden="true" />
                <div className="vmb-lid-label">
                  <span className="vmb-lid-label-text">our memories</span>
                  <span className="vmb-lid-label-sub">do not open unless emotional</span>
                </div>
                <span className="vmb-corner vmb-corner--tl" aria-hidden="true">🌸</span>
                <span className="vmb-corner vmb-corner--tr" aria-hidden="true">🌷</span>
                <span className="vmb-corner vmb-corner--bl" aria-hidden="true">✦</span>
                <span className="vmb-corner vmb-corner--br" aria-hidden="true">✦</span>
                <div className="vmb-pearls" aria-hidden="true">
                  {[0,1,2,3,4].map(j => <div key={j} className="vmb-pearl" />)}
                </div>
              </div>
              <div className="vmb-lid-front" />
            </motion.div>

            {/* ── BOX BODY ── */}
            <div className="vmb-body">
              <div className="vmb-grain-lines" aria-hidden="true">
                {[0,1,2,3,4,5,6,7].map(j => <div key={j} className="vmb-grain-line" />)}
              </div>
              <div className="vmb-worn-tl" aria-hidden="true" />
              <div className="vmb-worn-tr" aria-hidden="true" />
              <div className="vmb-worn-bl" aria-hidden="true" />
              <div className="vmb-worn-br" aria-hidden="true" />

              {/* Gold latch — hidden via AnimatePresence once opened */}
              <AnimatePresence>
                {!open && (
                  <motion.button
                    key="latch"
                    className="vmb-latch"
                    onClick={handleOpen}
                    aria-label="Open the memory box"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.3 } }}
                    whileHover={{ scale: 1.15, boxShadow: '0 0 28px rgba(201,168,76,0.85)' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="vmb-latch-plate" aria-hidden="true" />
                    <span className="vmb-latch-keyhole" aria-hidden="true" />
                    <span className="vmb-latch-hint">open me</span>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* ── INSIDE ── */}
              <div className="vmb-inside">
                {/* warm glow — fades in once, stays */}
                <motion.div
                  className="vmb-glow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: open ? 1 : 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                />
                <div className="vmb-lining" />

                {/* Closed placeholder — exits when first card appears */}
                <AnimatePresence>
                  {revealed === 0 && (
                    <motion.div
                      key="placeholder"
                      className="vmb-closed-inner"
                      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                    >
                      <span>✦</span>
                      <p>6 memories inside</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Cards — each appears once and stays */}
                {revealed > 0 && (
                  <div className="vmb-cards-grid">
                    {memoryBox.slice(0, revealed).map((item, i) => (
                      <VintageMemoryCard key={item.id} item={item} index={i} />
                    ))}
                  </div>
                )}

                {/* Reveal-next button — shown inside box after open, until all revealed */}
                {open && !allRevealed && (
                  <motion.div
                    className="vmb-reveal-wrap"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                  >
                    <motion.button
                      className="vmb-reveal-btn"
                      onClick={handleRevealNext}
                      whileHover={{ scale: 1.06, boxShadow: '0 0 28px rgba(201,168,76,0.6)' }}
                      whileTap={{ scale: 0.94 }}
                    >
                      Show another memory 💜
                    </motion.button>
                  </motion.div>
                )}

                {/* All revealed message */}
                {allRevealed && (
                  <motion.p
                    className="vmb-all-done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    Achievement unlocked: we somehow turned normal days into forever memories.
                  </motion.p>
                )}
              </div>
            </div>

            <div className="vmb-shadow" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   REASONS — UNLOCK GAME
══════════════════════════════════════════ */

const CHECKPOINTS = {
  5:  'Checkpoint reached: still not tired of loving you. 💜',
  10: 'Level up: best friend energy increased. ⭐',
  15: 'Warning: emotional damage loading. 🌸',
};

/* Confetti particle */
function ConfettiParticle({ i, total }) {
  const angle = (360 / total) * i + Math.random() * 20;
  const dist  = 55 + Math.random() * 40;
  const colors = ['#9b59b6','#c9a84c','#e8d5f5','#ff9de2','#fff'];
  return (
    <motion.span
      aria-hidden="true"
      style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 7, height: 7,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        background: colors[i % colors.length],
        pointerEvents: 'none',
      }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      animate={{
        opacity: 0,
        x: Math.cos((angle * Math.PI) / 180) * dist,
        y: Math.sin((angle * Math.PI) / 180) * dist,
        scale: 0,
        rotate: Math.random() * 360,
      }}
      transition={{ duration: 0.75 + Math.random() * 0.3, ease: 'easeOut' }}
    />
  );
}

function Confetti({ active }) {
  if (!active) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}>
      {Array.from({ length: 22 }).map((_, i) => (
        <ConfettiParticle key={i} i={i} total={22} />
      ))}
    </div>
  );
}

/* Single scrapbook card */
function ReasonCard({ reason, index, isFinal }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className={`scrap-card${isFinal ? ' scrap-card--final' : ''}`}
      style={{ '--rot': `${reason.rot}deg` }}
      initial={{ opacity: 0, scale: 0.7, rotate: reason.rot * 2, y: 30 }}
      animate={{ opacity: 1, scale: 1, rotate: reason.rot, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      whileHover={{ scale: 1.06, rotate: 0, y: -8, zIndex: 20,
        boxShadow: '0 24px 60px rgba(108,52,131,0.28)' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* washi tape top */}
      <div className="scrap-tape" aria-hidden="true">{reason.tape}</div>

      {/* level badge */}
      <div className="scrap-badge">Level {String(reason.id).padStart(2, '0')}</div>

      {/* reason text */}
      <p className="scrap-text">{reason.text}</p>

      {/* sticker corner */}
      <motion.span
        className="scrap-sticker"
        aria-hidden="true"
        animate={hovered ? { rotate: [0, 15, -10, 0], scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.5 }}
      >
        {reason.sticker}
      </motion.span>
    </motion.div>
  );
}

/* Checkpoint popup */
function CheckpointPopup({ msg, onDone }) {
  return (
    <motion.div
      className="checkpoint-popup"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -16 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <span className="checkpoint-emoji">🎉</span>
      <p>{msg}</p>
      <motion.button
        className="checkpoint-btn"
        onClick={onDone}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        Keep going 💜
      </motion.button>
    </motion.div>
  );
}

/* Main Reasons section */
function Reasons() {
  const [unlocked, setUnlocked]         = useState(0);
  const [burst, setBurst]               = useState(false);
  const [checkpoint, setCheckpoint]     = useState(null);
  const [allDone, setAllDone]           = useState(false);
  const btnRef = useRef(null);

  const total = reasons.length;

  const handleUnlock = () => {
    if (unlocked >= total) return;
    const next = unlocked + 1;
    setUnlocked(next);

    // sparkle burst
    setBurst(true);
    setTimeout(() => setBurst(false), 800);

    // checkpoint?
    if (CHECKPOINTS[next]) {
      setTimeout(() => setCheckpoint(CHECKPOINTS[next]), 400);
    }

    // all done
    if (next === total) {
      setTimeout(() => setAllDone(true), 500);
    }
  };

  const progressPct = (unlocked / total) * 100;

  return (
    <section className="section reasons-section" id="reasons">
      {/* section header */}
      <motion.div
        className="section-title"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={staggerContainer}
      >
        <motion.div className="kicker" variants={fadeUp}><Heart size={15} /> 19 Reasons</motion.div>
        <motion.h2 variants={fadeUp}>19 Tiny Reasons You&apos;re My Favorite Human</motion.h2>
        <motion.p variants={fadeUp}>Unlock one reason at a time. No skipping, madam.</motion.p>
      </motion.div>

      {/* progress bar */}
      <motion.div
        className="reasons-progress-wrap"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <div className="reasons-progress-label">
          {unlocked === 0
            ? 'No reasons unlocked yet. Start below 👇'
            : unlocked === total
            ? 'All 19 reasons unlocked 💜'
            : `Unlocked ${unlocked} / ${total} memories`}
        </div>
        <div className="reasons-progress-bar">
          <motion.div
            className="reasons-progress-fill"
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          />
          {/* heart markers every 5 */}
          {[5, 10, 15, 19].map((n) => (
            <span
              key={n}
              className={`progress-heart${unlocked >= n ? ' lit' : ''}`}
              style={{ left: `${(n / total) * 100}%` }}
            >
              💜
            </span>
          ))}
        </div>
      </motion.div>

      {/* cards grid */}
      <div className="scrap-grid">
        <AnimatePresence>
          {reasons.slice(0, unlocked).map((r, i) => (
            <ReasonCard key={r.id} reason={r} index={i} isFinal={r.id === 19} />
          ))}
        </AnimatePresence>

        {/* locked placeholder shown when nothing unlocked yet */}
        {unlocked === 0 && (
          <motion.div
            className="scrap-locked-placeholder"
            animate={{ scale: [1, 1.02, 1], rotate: [0, 1, -1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="scrap-lock-icon">🔒</span>
            <p>Your first reason is waiting…</p>
          </motion.div>
        )}
      </div>

      {/* unlock button */}
      {!allDone && (
        <motion.div
          className="unlock-btn-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div style={{ position: 'relative', display: 'inline-block' }} ref={btnRef}>
            <Confetti active={burst} />
            <motion.button
              className="unlock-btn"
              onClick={handleUnlock}
              disabled={unlocked >= total}
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(155,89,182,0.6)' }}
              whileTap={{ scale: 0.94 }}
              animate={{
                boxShadow: [
                  '0 12px 36px rgba(108,52,131,0.35)',
                  '0 12px 52px rgba(155,89,182,0.6)',
                  '0 12px 36px rgba(108,52,131,0.35)',
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="unlock-btn-icon">💜</span>
              {unlocked === 0
                ? 'Unlock Reason 1 💜'
                : `Unlock Reason ${unlocked + 1} 💜`}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* all-done celebration */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            className="reasons-complete"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          >
            <motion.div
              className="complete-emoji"
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.div>
            <h3>Achievement Unlocked</h3>
            <p>Shruthi officially became my forever person.</p>
            <div className="complete-hearts">
              {['💜','🌸','✨','🌷','⭐','💜','🌸','✨'].map((e, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {e}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* checkpoint popup */}
      <AnimatePresence>
        {checkpoint && (
          <div className="checkpoint-overlay">
            <CheckpointPopup msg={checkpoint} onDone={() => setCheckpoint(null)} />
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ══════════════════════════════════════════
   OPEN WHEN LETTERS — IMMERSIVE EXPERIENCE
══════════════════════════════════════════ */

/* scatter layout: rotation + vertical offset per card */
const SCATTER = [
  { rot: -4, y:  8 },
  { rot:  3, y: -6 },
  { rot: -2, y: 12 },
  { rot:  5, y:  0 },
  { rot: -3, y:  6 },
  { rot:  2, y: -4 },
];

/* sparkle positions around the opened letter */
const LETTER_SPARKLES = [
  { top: '8%',  left: '6%',  e: '🌸', s: 22 },
  { top: '5%',  right: '8%', e: '✨', s: 18 },
  { bottom: '10%', left: '4%',  e: '🌷', s: 20 },
  { bottom: '8%',  right: '6%', e: '💜', s: 18 },
  { top: '40%', left: '2%',  e: '✦',  s: 16 },
  { top: '35%', right: '3%', e: '🐚', s: 18 },
];

/* Floating envelope card in the scrapbook grid */
function EnvelopeCard({ letter, index, isSelected, isFaded, onClick }) {
  const sc = SCATTER[index] || { rot: 0, y: 0 };

  return (
    <motion.div
      className="owl-card-wrap"
      style={{ zIndex: isSelected ? 10 : 1 }}
      /* gentle float */
      animate={!isSelected && !isFaded
        ? { y: [sc.y, sc.y - 10, sc.y], rotate: [sc.rot, sc.rot + 1.5, sc.rot] }
        : {}}
      transition={{ duration: 5 + index * 0.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
    >
      <motion.button
        className="owl-envelope"
        style={{ '--env-color': letter.color, '--env-accent': letter.accent }}
        onClick={onClick}
        aria-label={`Open letter: ${letter.label}`}
        /* entry animation */
        initial={{ opacity: 0, scale: 0.8, rotate: sc.rot * 2, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: sc.rot, y: sc.y }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: index * 0.1, type: 'spring', stiffness: 200, damping: 20 }}
        /* fade siblings */
        animate={isFaded ? { opacity: 0.18, scale: 0.9, filter: 'blur(3px)' }
                         : { opacity: 1,    scale: 1,   filter: 'blur(0px)' }}
        whileHover={!isFaded && !isSelected
          ? { scale: 1.07, rotate: 0, y: sc.y - 8,
              boxShadow: `0 24px 60px ${letter.accent}55` }
          : {}}
      >
        {/* envelope body */}
        <div className="owl-env-body">
          {/* flap */}
          <div className="owl-env-flap" />
          {/* bottom triangle */}
          <div className="owl-env-bottom" />
          {/* left triangle */}
          <div className="owl-env-left" />
          {/* right triangle */}
          <div className="owl-env-right" />
          {/* seal */}
          <div className="owl-env-seal">
            <span>{letter.sticker}</span>
          </div>
        </div>
        {/* label below envelope */}
        <p className="owl-env-label">{letter.label}</p>
      </motion.button>
    </motion.div>
  );
}

/* Full-screen letter reader */
function LetterReader({ letter, onClose }) {
  const [phase, setPhase] = useState('intro'); // intro → opening → reading

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('opening'), 900);
    const t2 = setTimeout(() => setPhase('reading'), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <motion.div
      className="owl-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* ambient blobs */}
      <div className="owl-blob owl-blob-1" style={{ background: letter.color }} />
      <div className="owl-blob owl-blob-2" style={{ background: letter.accent + '44' }} />

      <motion.div
        className="owl-reader-wrap"
        initial={{ scale: 0.82, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.88, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        {/* ── INTRO PHASE ── */}
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="intro"
              className="owl-intro"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              transition={{ duration: 0.45 }}
            >
              <motion.span
                className="owl-intro-sticker"
                animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {letter.sticker}
              </motion.span>
              <p className="owl-intro-text">This one is for you, Shruthi…</p>
              <p className="owl-intro-sub">{letter.label}</p>
            </motion.div>
          )}

          {/* ── OPENING PHASE — envelope flap animation ── */}
          {phase === 'opening' && (
            <motion.div
              key="opening"
              className="owl-opening"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.35 }}
            >
              <div className="owl-big-envelope" style={{ '--env-color': letter.color, '--env-accent': letter.accent }}>
                <motion.div
                  className="owl-big-flap"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: -180 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="owl-big-body" />
                <motion.div
                  className="owl-paper-peek"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: -40, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
                >
                  📄
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* ── READING PHASE — full letter ── */}
          {phase === 'reading' && (
            <motion.div
              key="reading"
              className="owl-letter-sheet"
              style={{ '--env-accent': letter.accent }}
              initial={{ opacity: 0, y: 30, scaleY: 0.85 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: 20, scaleY: 0.9 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* decorative sparkles around letter */}
              {LETTER_SPARKLES.map((sp, i) => (
                <motion.span
                  key={i}
                  className="owl-letter-sparkle"
                  style={{ top: sp.top, left: sp.left, right: sp.right, bottom: sp.bottom, fontSize: sp.s }}
                  animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                >
                  {sp.e}
                </motion.span>
              ))}

              {/* washi tape top */}
              <div className="owl-washi" style={{ background: letter.accent + 'aa' }}>
                <span>{letter.sticker}</span>
              </div>

              {/* paper lines texture */}
              <div className="owl-paper-lines" />

              {/* letter label */}
              <motion.p
                className="owl-letter-label"
                style={{ color: letter.accent }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {letter.label}
              </motion.p>

              {/* letter body — paragraph by paragraph */}
              <div className="owl-letter-body">
                {letter.text.trim().split('\n\n').map((para, pi) => (
                  <motion.p
                    key={pi}
                    className={pi === 0 ? 'owl-letter-salutation' : 'owl-letter-para'}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + pi * 0.14, duration: 0.55 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* bottom sticker row */}
              <motion.div
                className="owl-letter-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                {[letter.sticker, '💜', letter.sticker].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </motion.div>

              {/* close button */}
              <motion.button
                className="owl-close-btn"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.08, boxShadow: `0 8px 28px ${letter.accent}55` }}
                whileTap={{ scale: 0.94 }}
                style={{ background: `linear-gradient(135deg, #4a1a6e, ${letter.accent})` }}
              >
                Fold it back 💜
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* Main Letters section */
function Letters() {
  const [selected, setSelected] = useState(null);

  const open  = (i) => setSelected(i);
  const close = ()  => setSelected(null);

  return (
    <section className="section owl-section" id="letters">
      <SectionTitle icon={Mail} kicker="Open When" title="Letters for every kind of feeling">
        Choose a feeling. Open the envelope. Let it in.
      </SectionTitle>

      {/* scattered envelope grid */}
      <div className="owl-scatter-grid">
        {openWhenLetters.map((letter, i) => (
          <EnvelopeCard
            key={letter.label}
            letter={letter}
            index={i}
            isSelected={selected === i}
            isFaded={selected !== null && selected !== i}
            onClick={() => open(i)}
          />
        ))}
      </div>

      {/* full-screen letter reader */}
      <AnimatePresence>
        {selected !== null && (
          <LetterReader
            key={selected}
            letter={openWhenLetters[selected]}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ══════════════════════════════════════════
   QUIZ — HOW WELL DO YOU KNOW US?
══════════════════════════════════════════ */

function Quiz({ onComplete }) {
  const [current, setCurrent]     = useState(0);
  const [score, setScore]         = useState(0);
  const [selected, setSelected]   = useState(null); // option string | null
  const [answered, setAnswered]   = useState(false);
  const [done, setDone]           = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const q = quizQuestions[current];
  const total = quizQuestions.length;

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    // score is computed in handleNext to avoid double-counting
  };

  const handleNext = () => {
    const isLast = current === total - 1;
    const addPoint = selected === q.correctAnswer ? 1 : 0;
    const newScore = score + addPoint;
    setScore(newScore);
    if (isLast) {
      setFinalScore(newScore);
      setDone(true);
      setTimeout(() => onComplete(newScore), 50);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const optionState = (option) => {
    if (!answered) return 'idle';
    if (option === q.correctAnswer) return 'correct';
    if (option === selected) return 'wrong';
    return 'dim';
  };

  const passed = finalScore >= 3;

  if (done) {
    return (
      <motion.div
        className="quiz-result-card"
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      >
        <motion.div
          className="quiz-result-emoji"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 16 }}
        >
          {passed ? '🎀' : '😌'}
        </motion.div>

        <motion.h3
          className="quiz-result-score"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Final Score: {finalScore} / {total}
        </motion.h3>

        <motion.p
          className={`quiz-result-msg${passed ? ' quiz-result-msg--pass' : ' quiz-result-msg--fail'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          {passed
            ? 'Okay fine, you passed. You deserve the certificate.'
            : 'Suspicious performance. Certificate rejected. Try again 😌'}
        </motion.p>

        <motion.div
          className="quiz-result-stickers"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {(passed ? ['💜','🌸','⭐','🎀','✨'] : ['😶','🌚','💀','😐','🙃']).map((e, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.07 }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {!passed && (
          <motion.button
            className="quiz-retry-btn"
            onClick={() => {
              setCurrent(0); setScore(0); setSelected(null);
              setAnswered(false); setDone(false); setFinalScore(0);
              onComplete(-1);
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Try again 💜
          </motion.button>
        )}
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={current}
        className="quiz-card"
        initial={{ opacity: 0, x: 48, filter: 'blur(4px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, x: -48, filter: 'blur(4px)' }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* progress row */}
        <div className="quiz-progress-row">
          <span className="quiz-progress-label">Question {current + 1} / {total}</span>
          <span className="quiz-score-label">Score: {score}</span>
        </div>

        {/* progress bar */}
        <div className="quiz-bar-track">
          <motion.div
            className="quiz-bar-fill"
            animate={{ width: `${((current) / total) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* question */}
        <p className="quiz-question">{q.question}</p>

        {/* options */}
        <div className="quiz-options">
          {q.options.map((opt) => {
            const state = optionState(opt);
            return (
              <motion.button
                key={opt}
                className={`quiz-option quiz-option--${state}`}
                onClick={() => handleSelect(opt)}
                disabled={answered}
                whileHover={!answered ? { scale: 1.04, y: -2 } : {}}
                whileTap={!answered ? { scale: 0.97 } : {}}
                animate={
                  state === 'correct' ? { boxShadow: ['0 0 0px rgba(72,199,142,0)', '0 0 22px rgba(72,199,142,0.6)', '0 0 14px rgba(72,199,142,0.4)'] } :
                  state === 'wrong'   ? { boxShadow: ['0 0 0px rgba(255,100,130,0)', '0 0 22px rgba(255,100,130,0.55)', '0 0 12px rgba(255,100,130,0.3)'] } :
                  {}
                }
                transition={{ duration: 0.5 }}
              >
                <span className="quiz-option-dot" />
                {opt}
                {state === 'correct' && <span className="quiz-option-badge quiz-option-badge--correct">✓</span>}
                {state === 'wrong'   && <span className="quiz-option-badge quiz-option-badge--wrong">✗</span>}
              </motion.button>
            );
          })}
        </div>

        {/* reaction + next */}
        <AnimatePresence>
          {answered && (
            <motion.div
              className="quiz-feedback-row"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className="quiz-reaction">
                {selected === q.correctAnswer ? '✨ Correct!' : '💜 Not quite, but okay.'}
              </span>
              <motion.button
                className="quiz-next-btn"
                onClick={handleNext}
                whileHover={{ scale: 1.06, boxShadow: '0 0 28px rgba(155,89,182,0.55)' }}
                whileTap={{ scale: 0.95 }}
              >
                {current === total - 1 ? 'See my score 🎀' : 'Next Question 💜'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

function QuizSection({ onQuizComplete }) {
  return (
    <section className="section quiz-section" id="quiz">
      <SectionTitle icon={Star} kicker="Mini Quiz" title="How Well Do You Know Us?">
        Let&apos;s see if you actually deserve this certificate 💜
      </SectionTitle>
      <motion.div
        className="quiz-wrap"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Quiz onComplete={onQuizComplete} />
      </motion.div>
    </section>
  );
}

/* CERTIFICATE */
async function handleDownloadPDF(certRef, setGenerating) {
  if (!certRef.current) return;
  setGenerating(true);

  try {
    // Dynamically import to keep initial bundle lean
    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);

    const el = certRef.current;

    // Temporarily remove border-radius & overflow so html2canvas captures cleanly
    const prevBorderRadius = el.style.borderRadius;
    const prevOverflow = el.style.overflow;
    el.style.borderRadius = '0';
    el.style.overflow = 'visible';

    const canvas = await html2canvas(el, {
      scale: 3,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      // Ensure pseudo-elements (::before / ::after borders) are captured
      onclone: (doc) => {
        const cloned = doc.querySelector('.certificate');
        if (cloned) {
          cloned.style.borderRadius = '0';
          cloned.style.overflow = 'visible';
          cloned.style.boxShadow = 'none';
        }
      },
    });

    el.style.borderRadius = prevBorderRadius;
    el.style.overflow = prevOverflow;

    const imgData = canvas.toDataURL('image/png');

    // A4 landscape in mm
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth();   // 297
    const pageH = pdf.internal.pageSize.getHeight();  // 210

    const margin = 12;
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;

    const imgW = canvas.width;
    const imgH = canvas.height;
    const ratio = Math.min(maxW / imgW, maxH / imgH);

    const finalW = imgW * ratio;
    const finalH = imgH * ratio;
    const x = (pageW - finalW) / 2;
    const y = (pageH - finalH) / 2;

    pdf.addImage(imgData, 'PNG', x, y, finalW, finalH, '', 'FAST');
    pdf.save('Shruthi_BestFriend_Certificate.pdf');
  } catch (err) {
    console.error('PDF generation failed:', err);
  } finally {
    setGenerating(false);
  }
}

function Certificate() {
  const [stamped, setStamped] = useState(false);
  const [generating, setGenerating] = useState(false);
  const certRef = useRef(null);

  return (
    <section className="section lavender-bg compact">
      <SectionTitle icon={Award} kicker="Official Certificate" title="For Shruthi, because normal wishes are too basic" />
      <motion.div
        className="certificate-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stampIn}
        onAnimationComplete={() => setStamped(true)}
      >
        {/* The ref wraps only the certificate card itself for clean capture */}
        <div className="certificate" ref={certRef}>
          <motion.span
            className="cert-ribbon"
            initial={{ rotate: -20, scale: 0 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 280, damping: 18 }}
          >
            🎀
          </motion.span>

          <motion.p className="cert-title" variants={fadeUp}>
            Certificate of Permanent Best Friendship
          </motion.p>
          <motion.p className="cert-awarded" variants={fadeUp}>Awarded to</motion.p>

          <motion.div
            className="cert-name"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 16 }}
          >
            {bestie.name}
          </motion.div>

          <motion.p className="cert-awarded" style={{ marginBottom: 16 }} variants={fadeUp}>For being</motion.p>

          <motion.ul
            className="cert-qualities"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {certificateQualities.map((q) => (
              <motion.li key={q} variants={fadeUp}>{q}</motion.li>
            ))}
          </motion.ul>

          <div className="cert-divider" />

          <motion.p
            className="cert-signature"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            Signed: {bestie.fromName}
          </motion.p>

          <motion.div
            className="cert-seal"
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 16 }}
            whileHover={{ scale: 1.12, rotate: 5 }}
          >
            💜
          </motion.div>
        </div>

        {/* Download button sits outside the ref so it won't appear in the PDF */}
        <motion.div
          className="cert-download-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <motion.button
            className={`cert-download-btn${generating ? ' generating' : ''}`}
            onClick={() => handleDownloadPDF(certRef, setGenerating)}
            disabled={generating}
            whileHover={!generating ? { scale: 1.05, boxShadow: '0 0 36px rgba(155,89,182,0.55)' } : {}}
            whileTap={!generating ? { scale: 0.97 } : {}}
          >
            {generating ? (
              <>
                <span className="cert-btn-spinner" />
                Preparing your certificate…
              </>
            ) : (
              <>
                <span className="cert-btn-icon">⬇</span>
                Download Certificate
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* BIRTHDAY MESSAGE */
function Message() {
  const paras = birthdayMessage.trim().split('\n\n');
  const greeting = paras[0];
  const body = paras.slice(1);

  return (
    <section className="section" id="message">
      <SectionTitle icon={Gift} kicker="Birthday Message" title="The part where she is supposed to cry" />
      <motion.div
        className="message-letter"
        initial={{ opacity: 0, scaleY: 0.85, y: 30 }}
        whileInView={{ opacity: 1, scaleY: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="message-flowers"
          aria-hidden="true"
          animate={{ y: [0, -6, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌸🌷🌸
        </motion.div>

        <motion.p
          className="message-greeting"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          {greeting}
        </motion.p>

        {body.map((para, i) => (
          <motion.p
            className="message-para"
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 + i * 0.12, duration: 0.65 }}
          >
            {para}
          </motion.p>
        ))}

        <motion.p
          className="message-sign"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          With all my love, {bestie.fromName} 💜
        </motion.p>

        <motion.div
          className="message-sparkles"
          aria-hidden="true"
          animate={{ y: [0, -8, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          ✨🌸✨
        </motion.div>
      </motion.div>
    </section>
  );
}

/* SURPRISE */
function FloatingHeart({ i }) {
  return (
    <motion.span
      style={{
        position: 'absolute',
        left: `${10 + i * 16}%`,
        bottom: 0,
        fontSize: 20 + (i % 3) * 4,
        pointerEvents: 'none',
      }}
      animate={{
        y: [0, -(70 + i * 18)],
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1.2, 1, 0.6],
        rotate: [0, i % 2 === 0 ? 15 : -15, 0],
      }}
      transition={{
        duration: 2.2,
        delay: i * 0.22,
        repeat: Infinity,
        repeatDelay: 1.5,
        ease: 'easeOut',
      }}
    >
      {['💜', '🌸', '✨', '🌷', '💜'][i % 5]}
    </motion.span>
  );
}

function Surprise() {
  const audioRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  const play = () => {
    setRevealed(true);
    setTimeout(() => audioRef.current?.play().catch(() => {}), 400);
  };

  return (
    <section className="surprise-section" id="surprise">
      <FloatingDecor />
      <SectionTitle icon={Mic2} kicker="Final Surprise" title="Click only if you are emotionally prepared" />

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="surprise-locked"
          >
            <motion.div
              className="locked-icon"
              animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              🔒
            </motion.div>
            <p className="locked-label">Something is waiting for you inside.</p>
            <motion.button
              className="cry-button"
              onClick={play}
              whileHover={{ scale: 1.06, boxShadow: '0 0 48px rgba(155,89,182,0.6)' }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 16px 48px rgba(108,52,131,0.4)', '0 16px 64px rgba(155,89,182,0.65)', '0 16px 48px rgba(108,52,131,0.4)'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart size={20} fill="white" /> Click only if you are ready to cry
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="card"
            className="voice-card"
            initial={{ opacity: 0, scale: 0.85, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ position: 'relative', height: 72, marginBottom: 8 }}>
              {[0, 1, 2, 3, 4].map((i) => <FloatingHeart key={i} i={i} />)}
            </div>

            <motion.span
              className="voice-card-icon"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 16 }}
            >
              🎙️
            </motion.span>

            <motion.h3
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              This one is not written. This one is from my heart.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Close your eyes, press play, and just listen. No words needed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.75 }}
              className="audio-glow-wrap"
            >
              <audio ref={audioRef} controls src="/voice-note.mp3" />
            </motion.div>

            <motion.div
              className="hearts-row"
              initial="hidden"
              animate="visible"
              variants={staggerFast}
            >
              {['��', '🌸', '✨', '🌷', '💜'].map((e, i) => (
                <motion.span
                  key={i}
                  variants={popIn}
                  whileHover={{ scale: 1.4, rotate: 10 }}
                >
                  {e}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* APP */
function App() {
  // quizScore: null = not attempted, -1 = failed, >= 0 = score
  const [quizScore, setQuizScore] = useState(null);
  const certUnlocked = quizScore !== null && quizScore >= 3;

  return (
    <main>
      <Hero />
      <Countdown />
      <Gallery />
      <MemoryBox />
      <Reasons />
      <Letters />
      <QuizSection onQuizComplete={setQuizScore} />
      {certUnlocked && <Certificate />}
      <Message />
      <Surprise />
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Made with embarrassing levels of love for {bestie.name} 💜
      </motion.footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
