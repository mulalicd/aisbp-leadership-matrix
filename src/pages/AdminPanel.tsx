import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, UserPlus, Shield, ArrowLeft, Check, Copy } from 'lucide-react';
import MatrixBackground from '@/components/MatrixBackground';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [createdUser, setCreatedUser] = useState<{ email: string; displayName: string } | null>(null);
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
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4">
      <MatrixBackground />
      <Card className="w-full max-w-lg bg-card border-border shadow-elevated relative z-10">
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
    </div>
  );
};

export default AdminPanel;
