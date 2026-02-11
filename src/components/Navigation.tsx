'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Lightbulb, Search, Send, ShieldCheck, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

const navItems = [
  { name: 'Knowledge Base', href: '/explore', icon: Search },
  { name: 'Submit Blueprint', href: '/submit', icon: Send },
  { name: 'The Code', href: '/community-code', icon: ShieldCheck },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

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

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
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
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-2 p-0">
              <SheetHeader className="p-6 border-b text-left">
                <SheetTitle className="text-xl font-black uppercase tracking-tighter">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 p-4">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'flex items-center gap-4 px-6 py-4 text-xs font-black uppercase tracking-widest transition-all rounded-2xl',
                        isActive 
                          ? 'bg-primary text-primary-foreground shadow-lg' 
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
              <div className="absolute bottom-8 left-0 right-0 px-8">
                <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-center">
                  India Accountability Lab <br /> Systems over Symptoms
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
