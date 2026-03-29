import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { ArrowRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Onboarding() {
  const [nameInput, setNameInput] = useState('');
  const { setName } = useLevelUp();
  const [, setLocation] = useLocation();

  const handleNext = () => {
    if (nameInput.trim()) {
      setName(nameInput.trim());
      setLocation('/roles-setup');
    }
  };

  return (
    <MobileLayout showNav={false}>
      <div className="flex flex-col items-center justify-center min-h-[100dvh] px-8 text-center">

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 relative"
        >
          {/* Diamond icon */}
          <div className="w-20 h-20 border-2 border-primary/80 rotate-45 flex items-center justify-center mx-auto"
            style={{ boxShadow: '0 0 30px hsl(38 92% 52% / 0.35), inset 0 0 20px hsl(38 92% 52% / 0.1)' }}>
            <Zap className="w-8 h-8 text-primary -rotate-45 fill-primary/20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <h1 className="font-display font-bold text-white leading-none tracking-tight" style={{ fontSize: '3.5rem' }}>
            LEVEL<span className="text-primary text-glow">UP</span>
          </h1>
          {/* Tagline with amber rule */}
          <div className="flex items-center gap-3 justify-center mt-3 mb-10">
            <div className="h-[1px] w-8 bg-primary/40" />
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-[0.2em]">Your life is a mission</p>
            <div className="h-[1px] w-8 bg-primary/40" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="w-full max-w-sm space-y-4"
        >
          <div className="text-left">
            <label className="text-[9px] font-bold text-primary/80 tracking-[0.25em] uppercase font-mono ml-1 mb-2 block">
              // OPERATIVE NAME
            </label>
            <div className="relative">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your callsign..."
                className="w-full bg-card border border-primary/25 border-t-primary/60 text-foreground placeholder:text-muted-foreground/40 px-5 py-4 text-base font-medium focus:outline-none focus:border-primary/80 transition-all font-sans"
                style={{ borderRadius: '2px' }}
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
              />
              {/* Corner notch */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[14px] border-r-[14px] border-t-primary/50" style={{ borderRightColor: 'transparent' }} />
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!nameInput.trim()}
            className="w-full bg-primary text-card font-display font-bold text-xl py-4 flex items-center justify-center gap-3 disabled:opacity-30 transition-all hover:brightness-110 active:scale-[0.98] uppercase tracking-wider"
            style={{ borderRadius: '2px', boxShadow: nameInput.trim() ? '0 0 20px hsl(38 92% 52% / 0.4)' : 'none' }}
          >
            DEPLOY
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-[9px] text-muted-foreground/40 font-mono tracking-widest text-center">
            YOUR PROGRESS STAYS ON THIS DEVICE
          </p>
        </motion.div>
      </div>
    </MobileLayout>
  );
}
