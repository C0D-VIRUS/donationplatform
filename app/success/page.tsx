import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background py-12 md:py-20 flex items-center justify-center">
      <div className="max-w-2xl w-full px-4">
        <Card className="border-primary">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-primary/10 p-4">
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl">Thank You!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div>
              <p className="text-lg text-foreground font-medium mb-2">
                Your donation request has been received!
              </p>
              <p className="text-muted-foreground mb-4">
                We've sent a confirmation email with donation details.
              </p>
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 inline-block">
                <p className="text-sm font-medium text-primary">
                  Status: <span className="font-bold">Under Review</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Our team will review your donation and send you an update via email.
                </p>
              </div>
            </div>

            <div className="bg-accent/5 rounded-lg border border-accent/20 p-6 text-left">
              <h3 className="font-bold text-foreground mb-3">What happens next?</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Your donation request is reviewed and verified</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>You'll receive an approval/status email</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>Approved donations are processed and allocated</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>You'll receive impact updates every month</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Return Home
                </Button>
              </Link>
              <Link href="/donate">
                <Button variant="outline">
                  Make Another Donation
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
