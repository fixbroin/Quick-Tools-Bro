'use client';

import React from 'react';
import { UserCircle, ShieldCheck } from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { AdminCredentialsTab } from '@/components/admin/AdminCredentialsTab';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminAccountPage() {
  const { admin, setAdminEmail, notify } = useAdminPanel();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
          <UserCircle className="h-6 w-6 text-primary" />
          Admin Profile &amp; Security
        </h1>
        <p className="text-sm text-muted-foreground">
          Update the administrator login email and password stored in the database.
        </p>
      </div>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Active Administrator Session</CardTitle>
              <CardDescription>Signed in via secure HTTP-only cookie token</CardDescription>
            </div>
            <Badge className="rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              Verified
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Signed in as <strong className="text-foreground">{admin?.email}</strong>. Changing your
          credentials here overrides the initial `.env` seed values and persists immediately in MySQL.
        </CardContent>
      </Card>

      <AdminCredentialsTab
        currentEmail={admin?.email || ''}
        onUpdated={(email) => setAdminEmail(email)}
        notify={notify}
      />
    </div>
  );
}
