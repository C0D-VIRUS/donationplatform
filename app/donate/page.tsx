'use client';

import { DonationForm } from '@/components/donation-form';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function DonateContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Make Your Donation
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Every donation makes a real difference. Your contribution will directly support the cause you choose.
          </p>
        </div>

        <div className="flex justify-center">
          <DonationForm />
        </div>

        {/* Information Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold text-lg text-foreground mb-3">Transparent</h3>
            <p className="text-muted-foreground">
              See exactly how your donation is being used. We provide complete transparency in all our operations.
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold text-lg text-foreground mb-3">Secure</h3>
            <p className="text-muted-foreground">
              Your donation is processed securely. We use industry-standard encryption to protect your information.
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold text-lg text-foreground mb-3">Impactful</h3>
            <p className="text-muted-foreground">
              Your contribution supports real change. Track the impact of your donation throughout the year.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DonatePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DonateContent />
    </Suspense>
  );
}
