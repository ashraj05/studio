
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
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
            <Lightbulb className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter leading-none uppercase">
              India Accountability <span className="text-primary">Lab</span>
            </span>
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-muted-foreground mt-1">Systems Over Symptoms</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl',
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
