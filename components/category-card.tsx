'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Book, Heart, Leaf } from 'lucide-react';

interface CategoryCardProps {
  category: 'education' | 'healthcare' | 'environment';
  title: string;
  description: string;
  impact: string;
  count: number;
}

const icons = {
  education: Book,
  healthcare: Heart,
  environment: Leaf,
};

export function CategoryCard({ category, title, description, impact, count }: CategoryCardProps) {
  const Icon = icons[category];

  return (
    <Card className="hover:border-primary transition-colors h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Impact</p>
            <p className="text-base text-foreground">{impact}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Donations</p>
            <p className="text-lg font-bold text-primary">{count}</p>
          </div>
        </div>
        <Link href={`/donate?category=${category}`}>
          <Button className="w-full bg-primary hover:bg-primary/90">
            Donate to {title}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
