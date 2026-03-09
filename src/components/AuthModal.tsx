import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock, Mail, ArrowRight, Loader2, Eye, EyeOff, Check, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { email: string; name?: string; id?: string }) => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'forgot-password'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [emailError, setEmailError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const { signIn } = useAuth();

  const validateEmail = useCallback((email: string) => {
    if (!email) {
      setEmailError('');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(emailRegex.test(email) ? '' : 'Please enter a valid email address');
  }, []);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailError || !formData.email) return;

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(formData.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setResetSent(true);
      toast.success('Password reset link sent. Check your inbox.');
    } catch (error: any) {
      console.error('Password reset error:', error);
      toast.error(error.message || 'Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailError) return;

    setIsLoading(true);

    try {
      const { user } = await signIn(formData.email, formData.password);
      if (user) {
        toast.success('Access granted. Welcome back.');
        onSuccess({
          id: user.id,
          email: user.email || formData.email,
          name: user.user_metadata?.display_name || user.user_metadata?.full_name,
        });
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      if (error.message?.includes('Invalid login credentials')) {
        toast.error('Invalid credentials. Please check your username and password.');
      } else if (error.message?.includes('Email not confirmed')) {
        toast.error('Email not confirmed. Please check your inbox for the verification link.');
      } else {
        toast.error(error.message || 'Authentication failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (newMode: 'login' | 'forgot-password') => {
    setMode(newMode);
    setFormData({ email: formData.email, password: '' });
    setEmailError('');
    setShowPassword(false);
    setResetSent(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border shadow-elevated sm:max-w-md p-0 overflow-hidden">
        {/* Red accent bar */}
        <div className="w-full h-1 bg-primary" />

        <div className="px-6 pt-6 pb-8 space-y-6">
          {/* AISBP Logo */}
          <div className="flex justify-center">
            <a href="https://aisbp.ai-studio.wiki/" target="_blank" rel="noopener noreferrer">
              <img
                src={aisbpLogo}
                alt="AISBP Framework"
                className="h-10 w-auto hover:opacity-80 transition-opacity"
              />
            </a>
          </div>

          <DialogHeader className="space-y-1">
            <DialogTitle className="font-display text-2xl font-bold text-foreground text-center">
              {mode === 'login' ? 'OPERATOR ACCESS' : 'PASSWORD RECOVERY'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-center text-sm">
              {mode === 'login'
                ? 'Enter your credentials to access The Leadership Matrix'
                : 'Enter your email to receive a password reset link'}
            </DialogDescription>
          </DialogHeader>

          {/* Forgot Password Form */}
          {mode === 'forgot-password' ? (
            <div className="space-y-4">
              {resetSent ? (
                <div className="text-center space-y-4 py-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center">
                    <Check className="w-6 h-6 text-accent-green" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Reset link sent!</p>
                    <p className="text-muted-foreground text-sm mt-1">
                      Check your inbox at <strong>{formData.email}</strong> for a password reset link.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={() => switchMode('login')}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="reset-email" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reset-email"
                        type="email"
                        variant="matrix"
                        placeholder="operator@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          validateEmail(e.target.value);
                        }}
                        className="pl-10"
                        required
                        autoComplete="email"
                      />
                    </div>
                    {emailError && (
                      <p className="text-xs text-destructive mt-1">{emailError}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isLoading || !!emailError || !formData.email}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        SEND RESET LINK
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      Back to Login
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <>
              {/* Email/Password Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      variant="matrix"
                      placeholder="operator@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        validateEmail(e.target.value);
                      }}
                      className="pl-10"
                      required
                      autoComplete="email"
                    />
                  </div>
                  {emailError && (
                    <p className="text-xs text-destructive mt-1">{emailError}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                      Password
                    </Label>
                    <button
                      type="button"
                      onClick={() => switchMode('forgot-password')}
                      className="text-xs text-primary hover:text-primary/80 transition-colors font-mono"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      variant="matrix"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10 pr-10"
                      required
                      minLength={8}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isLoading || !!emailError}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      ACCESS SYSTEM
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground pt-2">
                  Access credentials are provided after verified payment.
                  <br />
                  Contact <a href="mailto:mulalic.davor@outlook.com" className="text-primary hover:underline">mulalic.davor@outlook.com</a> for access.
                </p>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
