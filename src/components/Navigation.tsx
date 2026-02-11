'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Lightbulb, Search, Send, ShieldCheck } from 'lucide-react';

const navItems = [
  { name: 'Knowledge Base', href: '/explore', icon: Search },
  { name: 'Submit Blueprint', href: '/submit', icon: Send },
  { name: 'The Code', href: '/community-code', icon: ShieldCheck },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 transition-opacity hover:opacity-80 group">
          <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-[0.6rem] sm:rounded-[0.8rem] bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
            <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-xl font-black tracking-tighter leading-none uppercase">
              India Accountability <span className="text-primary">Lab</span>
            </span>
            <span className="text-[7px] sm:text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-muted-foreground mt-0.5 sm:mt-1">Systems Over Symptoms</span>
          </div>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-2 sm:px-4 py-2 text-[8px] sm:text-[10px] font-black uppercase tracking-widest transition-all rounded-lg sm:rounded-xl',
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden lg:inline">{item.name}</span>
                <span className="lg:hidden">{item.name.split(' ')[0]}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
