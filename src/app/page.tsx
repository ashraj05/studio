import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Search, ShieldCheck, Zap, Users, Lightbulb, Target } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 py-10 md:py-20">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto gap-6 px-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
          An Accountability Platform to Make India a Better Place to Live.
        </h1>
        <p className="text-lg text-muted-foreground text-balance">
          This is not a social media rant platform. This is for citizens who value integrity, 
          responsibility, innovation, and systems thinking.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/submit">
              <Send className="mr-2 h-4 w-4" />
              Submit a Problem & Idea
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <Link href="/explore">
              <Search className="mr-2 h-4 w-4" />
              Explore Ideas by Category
            </Link>
          </Button>
        </div>
      </section>

      {/* Core Philosophy */}
      <section className="bg-muted/30 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight mb-4">Our Core Philosophy</h2>
          <p className="text-muted-foreground">Moving from outrage to accountability through structured thinking.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PhilosophyCard 
            title="High Trust Society" 
            desc="Fostering transparency and reliability in every public interaction."
            icon={ShieldCheck}
          />
          <PhilosophyCard 
            title="Accountability over Outrage" 
            desc="Constructive analysis beats performative anger every single time."
            icon={Target}
          />
          <PhilosophyCard 
            title="Clarity over Ideology" 
            desc="Solutions rooted in data and reality, not political leanings."
            icon={Lightbulb}
          />
          <PhilosophyCard 
            title="Innovation through Responsibility" 
            desc="Creators who own their impact on the system they are fixing."
            icon={Zap}
          />
          <PhilosophyCard 
            title="High Productivity, Low Greed" 
            desc="Designing systems that prioritize outcomes for the collective."
            icon={Users}
          />
        </div>
      </section>

      {/* Categories Brief */}
      <section className="px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Broad Areas of Impact</h2>
            <p className="text-muted-foreground mt-2">Solving at the root cause level across 20+ specific domains.</p>
          </div>
          <Button variant="link" asChild className="p-0 text-primary">
            <Link href="/explore">View all categories &rarr;</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'Policy Design', 'Governance', 'Education', 'Public Health', 
            'Infrastructure', 'Environment', 'Economy', 'Civic Sense'
          ].map((cat) => (
            <div key={cat} className="p-4 rounded-xl border bg-card hover:border-primary/40 transition-colors">
              <span className="font-medium">{cat}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function PhilosophyCard({ title, desc, icon: Icon }: { title: string, desc: string, icon: any }) {
  return (
    <Card className="border-none shadow-sm bg-background">
      <CardContent className="pt-6">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}