import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { Loader2, UserPlus, Shield, ArrowLeft, Check, Copy, Users, RefreshCw, Ban, ShieldCheck, KeyRound } from 'lucide-react';
import MatrixBackground from '@/components/MatrixBackground';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';

interface RegisteredUser {
  user_id: string;
  email: string;
  display_name: string | null;
  created_at: string;
  last_login_at: string | null;
  is_banned: boolean;
}

const AdminPanel = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [togglingUser, setTogglingUser] = useState<string | null>(null);
  const [resettingUser, setResettingUser] = useState<string | null>(null);
  const [createdUser, setCreatedUser] = useState<{ email: string; displayName: string } | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    displayName: '',
  });

  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        setCheckingRole(false);
        return;
      }
      const { data } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();

      setIsAdmin(!!data);
      setCheckingRole(false);
    };

    if (!authLoading) checkAdmin();
  }, [user, authLoading]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const { data, error } = await supabase.functions.invoke('admin-list-users');
      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);
      setRegisteredUsers(data.users || []);
    } catch (err: any) {
      toast.error('Failed to load users: ' + (err.message || 'Unknown error'));
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchUsers();
  }, [isAdmin]);

  const handleToggleAccess = async (targetUserId: string, currentlyBanned: boolean) => {
    const action = currentlyBanned ? 'unban' : 'ban';
    const confirmMsg = currentlyBanned
      ? 'Vratiti pristup ovom korisniku?'
      : 'Jeste li sigurni da želite ukinuti pristup ovom korisniku? Neće se moći prijaviti.';

    if (!confirm(confirmMsg)) return;

    setTogglingUser(targetUserId);
    try {
      const { data, error } = await supabase.functions.invoke('admin-toggle-user', {
        body: { targetUserId, action },
      });
      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      toast.success(currentlyBanned ? 'Pristup vraćen.' : 'Pristup ukinut.');
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message || 'Action failed.');
    } finally {
      setTogglingUser(null);
    }
  };


  const handleResetPassword = async (email: string, userId: string) => {
    if (!confirm(`Send password reset email to ${email}?`)) return;
    setResettingUser(userId);
    try {
      const { data, error } = await supabase.functions.invoke('admin-reset-password', {
        body: { action: 'reset-password', email },
      });
      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);
      toast.success(`Reset email sent to ${email}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to send reset email.');
    } finally {
      setResettingUser(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;

    setIsCreating(true);
    try {
      const { data, error } = await supabase.functions.invoke('admin-create-user', {
        body: {
          email: formData.email,
          password: formData.password,
          displayName: formData.displayName || undefined,
        },
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      setCreatedUser({
        email: formData.email,
        displayName: data.user?.displayName || formData.email.split('@')[0],
      });
      toast.success(`User ${formData.email} created successfully!`);
      setFormData({ email: '', password: '', displayName: '' });
      fetchUsers();
    } catch (error: any) {
      console.error('Create user error:', error);
      const msg = error.message || '';
      if (msg.includes('already been registered')) {
        toast.error('Ovaj email je već registriran u sistemu. Koristite drugi email.');
      } else {
        toast.error(msg || 'Failed to create user.');
      }
    } finally {
      setIsCreating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  if (authLoading || checkingRole) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-background relative flex items-center justify-center p-4">
        <MatrixBackground />
        <Card className="w-full max-w-md bg-card border-border shadow-elevated relative z-10">
          <div className="w-full h-1 bg-destructive rounded-t-lg" />
          <CardHeader className="text-center">
            <Shield className="w-12 h-12 text-destructive mx-auto mb-2" />
            <CardTitle className="font-display text-2xl">ACCESS DENIED</CardTitle>
            <CardDescription>You do not have administrator privileges.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="hero" className="w-full" onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative flex items-start justify-center p-4 pt-8">
      <MatrixBackground />
      <div className="w-full max-w-4xl space-y-6 relative z-10">
        {/* Create User Card */}
        <Card className="bg-card border-border shadow-elevated">
          <div className="w-full h-1 bg-primary rounded-t-lg" />
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <img src={aisbpLogo} alt="AISBP Framework" className="h-10 w-auto" />
            </div>
            <div>
              <CardTitle className="font-display text-2xl font-bold text-foreground">
                ADMIN PANEL
              </CardTitle>
              <CardDescription className="text-muted-foreground text-sm mt-1">
                Create operator accounts for verified users
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {createdUser && (
              <div className="bg-accent-green/10 border border-accent-green/30 rounded-sm p-4 space-y-2">
                <div className="flex items-center gap-2 text-accent-green font-medium">
                  <Check className="w-4 h-4" />
                  Account Created Successfully
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Email: <strong className="text-foreground">{createdUser.email}</strong></span>
                    <button onClick={() => copyToClipboard(createdUser.email)} className="text-muted-foreground hover:text-foreground">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs">Send login credentials to the user's payment email.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="admin-email" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                  User Email *
                </Label>
                <Input
                  id="admin-email"
                  type="email"
                  variant="matrix"
                  placeholder="user@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admin-password" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                  Temporary Password *
                </Label>
                <Input
                  id="admin-password"
                  type="text"
                  variant="matrix"
                  placeholder="Min 8 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={8}
                />
                <p className="text-xs text-muted-foreground">User can change via "Forgot Password" after first login.</p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admin-name" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                  Display Name (optional)
                </Label>
                <Input
                  id="admin-name"
                  type="text"
                  variant="matrix"
                  placeholder="John Doe"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isCreating || !formData.email || !formData.password || formData.password.length < 8}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    CREATE OPERATOR ACCOUNT
                  </>
                )}
              </Button>
            </form>

            <div className="pt-2 border-t border-border">
              <Button variant="outline" className="w-full" onClick={() => navigate('/')}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Main
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Registered Users Card */}
        <Card className="bg-card border-border shadow-elevated">
          <div className="w-full h-1 bg-primary/60 rounded-t-lg" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <CardTitle className="font-display text-lg text-foreground">
                  REGISTERED USERS ({registeredUsers.length})
                </CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={fetchUsers} disabled={loadingUsers}>
                <RefreshCw className={`w-4 h-4 ${loadingUsers ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loadingUsers && registeredUsers.length === 0 ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : registeredUsers.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No users found.</p>
            ) : (
              <div className="overflow-auto max-h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-mono text-xs uppercase">Email</TableHead>
                      <TableHead className="font-mono text-xs uppercase">Display Name</TableHead>
                      <TableHead className="font-mono text-xs uppercase">Registered</TableHead>
                      <TableHead className="font-mono text-xs uppercase">Status</TableHead>
                      <TableHead className="font-mono text-xs uppercase text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registeredUsers.map((u) => (
                      <TableRow key={u.user_id} className={u.is_banned ? 'opacity-60' : ''}>
                        <TableCell className="font-mono text-sm">
                          <div className="flex items-center gap-1.5">
                            <span>{u.email}</span>
                            <button onClick={() => copyToClipboard(u.email)} className="text-muted-foreground hover:text-foreground">
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{u.display_name || '—'}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {new Date(u.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {u.is_banned ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded bg-destructive/15 text-destructive">
                              <Ban className="w-3 h-3" /> BANNED
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded bg-accent-green/15 text-accent-green">
                              <ShieldCheck className="w-3 h-3" /> ACTIVE
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={resettingUser === u.user_id}
                              onClick={() => handleResetPassword(u.email, u.user_id)}
                              title="Send reset password email"
                            >
                              {resettingUser === u.user_id ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                <KeyRound className="w-3 h-3" />
                              )}
                            </Button>
                            {u.user_id !== user?.id && (
                              <Button
                                variant={u.is_banned ? 'outline' : 'destructive'}
                                size="sm"
                                disabled={togglingUser === u.user_id}
                                onClick={() => handleToggleAccess(u.user_id, u.is_banned)}
                              >
                                {togglingUser === u.user_id ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : u.is_banned ? (
                                  <>
                                    <ShieldCheck className="w-3 h-3" />
                                    Unban
                                  </>
                                ) : (
                                  <>
                                    <Ban className="w-3 h-3" />
                                    Ban
                                  </>
                                )}
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPanel;
