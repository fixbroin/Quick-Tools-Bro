'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Mail, KeyRound, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { SITE_CONFIG } from '@/lib/config';

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { admin, authLoading, refreshAdminData } = useAdminPanel();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!authLoading && admin) {
      router.replace('/admin');
    }
  }, [admin, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error || 'Wrong email or password entered.';
        setErrorMsg(msg);
        toast({ title: 'Access Denied', description: msg, variant: 'destructive' });
        return;
      }

      await refreshAdminData();
      toast({ title: 'Welcome back', description: `Signed in as ${data.admin.email}` });
      router.replace('/admin');
    } catch {
      const msg = 'Unable to connect to server/MySQL.';
      setErrorMsg(msg);
      toast({ title: 'Login Error', description: msg, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-md shadow-xl border-primary/10">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto mb-2 flex items-center justify-center gap-2.5">
            <Image
              src="/android-chrome-192x192.png"
              alt={SITE_CONFIG.name}
              width={48}
              height={48}
              className="rounded-xl shadow-md"
            />
            <span className="font-headline text-2xl font-black tracking-tight">{SITE_CONFIG.name}</span>
          </div>
          <CardTitle className="text-2xl font-headline font-bold">Admin Panel Login</CardTitle>
          <CardDescription>Restricted access for site administrators.</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email" className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                Admin Email
              </Label>
              <Input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                autoComplete="username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password" className="flex items-center">
                <KeyRound className="mr-2 h-4 w-4 text-muted-foreground" />
                Password
              </Label>
              <Input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-destructive">{errorMsg}</p>
            )}
          </CardContent>

          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full font-bold" size="lg" disabled={submitting}>
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Login to Admin Panel
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
