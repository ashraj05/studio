'use client';

import Link from 'next/link';
import { Lightbulb, Mail, Send, Search, Info, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/20 mt-12 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                <Lightbulb className="h-6 w-6" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase">
                India Accountability <span className="text-primary">Lab</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              A civic thinking platform for people who believe that clarity, accountability, and responsibility are the foundations of a better society.
            </p>
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Founder & Curator</p>
              <p className="font-bold text-sm">Ashwani Raj</p>
            </div>
          </div>

          {/* Links Column */}
          <div className="space-y-6">
            <h4 className="font-black text-xs uppercase tracking-widest border-b border-primary/10 pb-2">Get Involved</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/submit" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2">
                  <Send className="h-3 w-3" /> Submit a Proposal
                </Link>
              </li>
              <li>
                <Link href="/explore" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2">
                  <Search className="h-3 w-3" /> Explore the Lab
                </Link>
              </li>
              <li>
                <Link href="/community-code" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2">
                  <ShieldCheck className="h-3 w-3" /> Community Code
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2">
                  <Info className="h-3 w-3" /> About the Platform
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h4 className="font-black text-xs uppercase tracking-widest border-b border-primary/10 pb-2">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:rajash0509@gmail.com" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2 break-all">
                  <Mail className="h-3 w-3 shrink-0" /> rajash0509@gmail.com
                </a>
              </li>
              <li className="pt-2 sm:pt-4 space-y-3">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Values</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-muted px-2 py-1 rounded">Quality of Life</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-muted px-2 py-1 rounded">Scientific Temper</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-muted px-2 py-1 rounded">Fair Systems</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} India Accountability Lab. Built for clarity. Sustained by responsibility.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <span className="text-[9px] font-black uppercase tracking-widest text-primary/40 whitespace-nowrap">Not Social Media</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-primary/40 whitespace-nowrap">Not Political</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-primary/40 whitespace-nowrap">Not a Rant Forum</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
