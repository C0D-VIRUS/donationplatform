'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            D
          </div>
          <span className="font-bold text-xl text-foreground">Donate</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/donate" className="text-foreground hover:text-primary transition-colors">
            Donate
          </Link>
          <Link href="/admin" className="text-foreground hover:text-primary transition-colors text-sm">
            Admin
          </Link>
        </nav>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
}
