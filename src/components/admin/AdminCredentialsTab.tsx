'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { KeyRound, Loader2, Mail, ShieldCheck } from 'lucide-react';

interface AdminCredentialsTabProps {
  currentEmail: string;
  onUpdated: (email: string) => void;
  notify: (title: string, description?: string, variant?: 'default' | 'destructive') => void;
}

export function AdminCredentialsTab({
  currentEmail,
  onUpdated,
  notify,
}: AdminCredentialsTabProps) {
  const [newEmail, setNewEmail] = useState(currentEmail);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      notify('Mismatch', 'New password and confirmation do not match.', 'destructive');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/credentials', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword,
          newEmail,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Update failed.');

      onUpdated(data.admin.email);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      notify('Account updated', 'Your new admin login credentials are now active.');
    } catch (err) {
      notify('Error', err instanceof Error ? err.message : 'Failed to update credentials.', 'destructive');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Admin Login Email &amp; Password
        </CardTitle>
        <CardDescription>
          Once changed here, your updated credentials are stored hashed in MySQL and immediately override the initial <code className="text-xs">.env</code> bootstrap login.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="acct-email">Admin Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="acct-email"
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="acct-current-pw">Current Password (Required)</Label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="acct-current-pw"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="acct-new-pw">New Password (Optional — leave blank to keep current)</Label>
            <Input
              id="acct-new-pw"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 6 characters"
            />
          </div>

          {newPassword && (
            <div className="space-y-2">
              <Label htmlFor="acct-confirm-pw">Confirm New Password</Label>
              <Input
                id="acct-confirm-pw"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
              />
            </div>
          )}

          <Button type="submit" disabled={saving} className="font-bold">
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Save Admin Credentials
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
