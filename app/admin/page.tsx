'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminLoginSchema, AdminLogin } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import Link from 'next/link';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdminLogin>({
    resolver: zodResolver(adminLoginSchema),
  });

  const onLoginSubmit = async (data: AdminLogin) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', ...data }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      toast.success('Login successful!');
      setTimeout(() => {
        window.location.href = '/admin/dashboard';
      }, 1500);
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 md:py-20 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Admin Access</CardTitle>
            <CardDescription>
              Sign in to view and manage donations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Sign In</TabsTrigger>
                <TabsTrigger value="info">Information</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="mt-6">
                <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <Input
                        type="email"
                        placeholder="admin@donate.app"
                        {...register('email')}
                      />
                      {errors.email && <p className="text-destructive text-sm mt-2">{errors.email.message}</p>}
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Password</FieldLabel>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...register('password')}
                      />
                      {errors.password && <p className="text-destructive text-sm mt-2">{errors.password.message}</p>}
                    </Field>
                  </FieldGroup>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="info" className="mt-6 space-y-4">
                <div className="bg-accent/5 rounded-lg border border-accent/20 p-4">
                  <h3 className="font-bold text-foreground mb-2">Admin Credentials</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Use these credentials to access the admin panel:
                  </p>
                  <div className="space-y-2 text-sm font-mono bg-card rounded p-3 border border-border">
                    <p>Email: <span className="text-primary">abiralsubedi90@gmail.com</span></p>
                    <p>Password: <span className="text-primary">abiralsubedi90@gmail.com</span></p>
                    <br />
                    <p>Email: <span className="text-primary">poudelrupace@gmail.com</span></p>
                    <p>Password: <span className="text-primary">poudelrupace@gmail.com</span></p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  The admin dashboard allows you to view all donations, filter by category, and track impact metrics.
                </p>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center">
              <Link href="/" className="text-primary hover:underline text-sm">
                Back to Home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
