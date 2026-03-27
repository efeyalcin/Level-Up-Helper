import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function MobileLayout({ children, showNav = true }: { children: ReactNode, showNav?: boolean }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] w-full flex justify-center bg-background/95 relative overflow-hidden text-foreground">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none z-0 flex justify-center">
        <div className="w-full max-w-[430px] h-full relative">
          <div className="absolute top-[-10%] left-[-20%] w-[70%] h-[40%] rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-20%] w-[70%] h-[40%] rounded-full bg-secondary/10 blur-[100px]" />
          {/* Use imported image if needed, else rely on CSS glows. We declared an image, let's use it as a subtle overlay */}
          <img 
            src={`${import.meta.env.BASE_URL}images/bg-nebula.png`} 
            alt="Space Nebula Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-screen"
          />
        </div>
      </div>

      <div className="w-full max-w-[430px] min-h-[100dvh] relative z-10 flex flex-col border-x border-white/5 bg-background/40 backdrop-blur-2xl shadow-2xl">
        <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>

        {showNav && (
          <nav className="absolute bottom-0 w-full h-20 bg-card/80 backdrop-blur-lg border-t border-white/10 flex items-center justify-around px-6 z-50">
            <NavItem href="/" icon={<Home className="w-6 h-6" />} label="Home" isActive={location === '/'} />
            <NavItem href="/profile" icon={<User className="w-6 h-6" />} label="Profile" isActive={location === '/profile'} />
          </nav>
        )}
      </div>
    </div>
  );
}

function NavItem({ href, icon, label, isActive }: { href: string; icon: ReactNode; label: string; isActive: boolean }) {
  return (
    <Link href={href} className={cn(
      "flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-2xl transition-all duration-300",
      isActive ? "text-primary" : "text-muted-foreground hover:text-white"
    )}>
      <div className={cn(
        "p-2 rounded-xl transition-all duration-300",
        isActive && "bg-primary/20 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
      )}>
        {icon}
      </div>
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </Link>
  );
}
