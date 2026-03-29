import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Shield, Target, BarChart2, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function MobileLayout({ children, showNav = true }: { children: ReactNode, showNav?: boolean }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] w-full flex justify-center bg-background relative overflow-hidden text-foreground">
      {/* Grid background */}
      <div className="fixed inset-0 forge-grid pointer-events-none z-0" />
      {/* Subtle scanline overlay */}
      <div className="fixed inset-0 scanlines pointer-events-none z-0 opacity-30" />
      {/* Ambient amber corner glow */}
      <div className="fixed inset-0 pointer-events-none z-0 flex justify-center">
        <div className="w-full max-w-[430px] h-full relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[30%] bg-primary/5 blur-[80px] rounded-full" />
        </div>
      </div>

      <div className="w-full max-w-[430px] min-h-[100dvh] relative z-10 flex flex-col border-x border-primary/10 bg-background/85">
        <main className="flex-1 overflow-y-auto no-scrollbar pb-20">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>

        {showNav && (
          <nav className="absolute bottom-0 w-full h-[64px] bg-card border-t border-primary/20 flex items-center justify-around px-1 z-50">
            {/* Top amber line */}
            <div className="absolute top-[-1px] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <NavItem href="/"         icon={<Home     className="w-5 h-5" />} label="HOME"     isActive={location === '/'}         />
            <NavItem href="/roles"    icon={<Shield   className="w-5 h-5" />} label="ROLES"    isActive={location === '/roles'}    />
            <NavItem href="/missions" icon={<Target   className="w-5 h-5" />} label="MISSIONS" isActive={location === '/missions'} />
            <NavItem href="/progress" icon={<BarChart2 className="w-5 h-5" />} label="STATS"  isActive={location === '/progress'} />
            <NavItem href="/profile"  icon={<User     className="w-5 h-5" />} label="PROFILE"  isActive={location === '/profile'}  />
          </nav>
        )}
      </div>
    </div>
  );
}

function NavItem({ href, icon, label, isActive }: { href: string; icon: ReactNode; label: string; isActive: boolean }) {
  return (
    <Link href={href} className={cn(
      "relative flex flex-col items-center justify-center gap-0.5 w-14 py-2 transition-all duration-200",
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground/70"
    )}>
      {/* Amber underline indicator */}
      {isActive && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[2px] bg-primary"
          style={{ boxShadow: '0 0 8px hsl(38 92% 52% / 0.8)' }}
        />
      )}
      <div className={cn("transition-all duration-200", isActive && "text-primary")}>
        {icon}
      </div>
      <span className={cn(
        "text-[8px] font-bold tracking-widest transition-all duration-200",
        "font-mono",
        isActive ? "text-primary" : "text-muted-foreground"
      )}>{label}</span>
    </Link>
  );
}
