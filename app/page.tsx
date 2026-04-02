'use client';

import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/category-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Stats {
  education: number;
  healthcare: number;
  environment: number;
}

export default function Home() {
  const [stats, setStats] = useState<Stats>({
    education: 0,
    healthcare: 0,
    environment: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eduRes, healthRes, envRes] = await Promise.all([
          fetch('/api/donations?category=education&limit=1'),
          fetch('/api/donations?category=healthcare&limit=1'),
          fetch('/api/donations?category=environment&limit=1'),
        ]);

        const [eduData, healthData, envData] = await Promise.all([
          eduRes.json(),
          healthRes.json(),
          envRes.json(),
        ]);

        setStats({
          education: eduData.total || 0,
          healthcare: healthData.total || 0,
          environment: envData.total || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">
            Know that your donation is making a difference
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Every donation supports meaningful causes. Choose from education, healthcare, or environment initiatives and track the impact of your generosity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-3 h-auto">
                Start Donating
              </Button>
            </Link>
            <Link href="#categories">
              <Button variant="outline" className="text-base px-8 py-3 h-auto">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-card rounded-lg border border-border p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {stats.education + stats.healthcare + stats.environment}
            </p>
            <p className="text-muted-foreground">Total Donations</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">3</p>
            <p className="text-muted-foreground">Categories Supported</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">100%</p>
            <p className="text-muted-foreground">Transparent Impact</p>
          </div>
        </div>

        {/* Categories Section */}
        <section id="categories" className="scroll-mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Choose Your Cause
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CategoryCard
              category="education"
              title="Education"
              description="Support scholarships, schools, and learning programs"
              impact="Provide quality education to underserved communities"
              count={stats.education}
            />
            <CategoryCard
              category="healthcare"
              title="Healthcare"
              description="Fund medical research and health initiatives"
              impact="Improve access to essential healthcare services"
              count={stats.healthcare}
            />
            <CategoryCard
              category="environment"
              title="Environment"
              description="Protect nature and fight climate change"
              impact="Preserve ecosystems for future generations"
              count={stats.environment}
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-20 bg-accent/5 rounded-lg border border-accent/20 p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to make an impact?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every dollar counts. Your donation directly supports the causes you care about.
          </p>
          <Link href="/donate">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 h-auto">
              Donate Now
            </Button>
          </Link>
        </section>
      </section>
    </div>
  );
}
