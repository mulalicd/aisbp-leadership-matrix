import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock, Mail, User, ArrowRight, Loader2, Eye, EyeOff, Check, X, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { lovable } from '@/integrations/lovable/index';
import { supabase } from '@/integrations/supabase/client';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { email: string; name?: string; id?: string }) => void;
}

interface PasswordStrength {
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
}

const getPasswordStrength = (password: string): PasswordStrength => ({
  hasMinLength: password.length >= 8,
  hasUppercase: /[A-Z]/.test(password),
  hasLowercase: /[a-z]/.test(password),
  hasNumber: /[0-9]/.test(password),
  hasSymbol: /[^A-Za-z0-9]/.test(password),
});

const isPasswordStrong = (strength: PasswordStrength): boolean =>
  Object.values(strength).every(Boolean);

const PasswordRule = ({ met, label }: { met: boolean; label: string }) => (
  <div className="flex items-center gap-1.5 text-xs">
    {met ? (
      <Check className="w-3 h-3 text-accent-green" />
    ) : (
      <X className="w-3 h-3 text-muted-foreground" />
    )}
    <span className={met ? 'text-accent-green' : 'text-muted-foreground'}>{label}</span>
  </div>
);

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot-password'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });
  const [emailError, setEmailError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const { signIn, signUp } = useAuth();
  const passwordStrength = getPasswordStrength(formData.password);

  const validateEmail = useCallback((email: string) => {
    if (!email) {
      setEmailError('');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(emailRegex.test(email) ? '' : 'Please enter a valid email address');
  }, []);

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      const result = await lovable.auth.signInWithOAuth('google', {
        redirect_uri: window.location.origin,
      });

      if (result.error) {
        toast.error('Google sign-in failed. Please try again.');
        console.error('Google OAuth error:', result.error);
      }
    } catch (error: any) {
      console.error('Google login error:', error);
      toast.error('Google sign-in failed. Please try again.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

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

    if (mode === 'register' && !isPasswordStrong(passwordStrength)) {
      toast.error('Password does not meet all strength requirements.');
      return;
    }

    setIsLoading(true);

    try {
      if (mode === 'login') {
        const { user } = await signIn(formData.email, formData.password);
        if (user) {
          toast.success('Access granted. Welcome back.');
          onSuccess({
            id: user.id,
            email: user.email || formData.email,
            name: user.user_metadata?.display_name || user.user_metadata?.full_name,
          });
        }
      } else {
        const { user } = await signUp(formData.email, formData.password, formData.name);
        if (user) {
          toast.success('Registration complete. Please check your email to verify your account.');
          onSuccess({
            id: user.id,
            email: user.email || formData.email,
            name: formData.name || user.email?.split('@')[0],
          });
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      if (error.message?.includes('Invalid login credentials')) {
        toast.error('Username or password is incorrect. If you registered with Google, use "Continue with Google".');
      } else if (error.message?.includes('already registered')) {
        toast.error('Email already registered. Use login instead.');
      } else {
        toast.error(error.message || 'Authentication failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (newMode: 'login' | 'register' | 'forgot-password') => {
    setMode(newMode);
    setFormData({ email: formData.email, password: '', name: '' });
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
              {mode === 'login' ? 'OPERATOR ACCESS' : mode === 'register' ? 'REGISTRATION' : 'PASSWORD RECOVERY'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-center text-sm">
              {mode === 'login'
                ? 'Enter your credentials to access The Leadership Matrix'
                : mode === 'register'
                ? 'Create your operator profile'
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
              {/* Google OAuth Button */}
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full flex items-center justify-center gap-3 border-border hover:bg-muted/50 transition-all"
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading || isLoading}
              >
                {isGoogleLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                )}
                <span className="font-medium">
                  {isGoogleLoading ? 'Connecting...' : 'Continue with Google'}
                </span>
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-3 text-muted-foreground font-mono tracking-wider">
                    or continue with email
                  </span>
                </div>
              </div>

              {/* Email/Password Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div className="space-y-1.5 animate-fade-in-up">
                    <Label htmlFor="name" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                      Operator Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        variant="matrix"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-10"
                        autoComplete="name"
                      />
                    </div>
                  </div>
                )}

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
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => switchMode('forgot-password')}
                        className="text-xs text-primary hover:text-primary/80 transition-colors font-mono"
                      >
                        Forgot password?
                      </button>
                    )}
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
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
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

                  {/* Password strength indicators (register only) */}
                  {mode === 'register' && formData.password.length > 0 && (
                    <div className="grid grid-cols-2 gap-1 pt-1">
                      <PasswordRule met={passwordStrength.hasMinLength} label="8+ characters" />
                      <PasswordRule met={passwordStrength.hasUppercase} label="Uppercase" />
                      <PasswordRule met={passwordStrength.hasLowercase} label="Lowercase" />
                      <PasswordRule met={passwordStrength.hasNumber} label="Number" />
                      <PasswordRule met={passwordStrength.hasSymbol} label="Symbol" />
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isLoading || isGoogleLoading || !!emailError}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      {mode === 'login' ? 'ACCESS SYSTEM' : 'CREATE PROFILE'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {mode === 'login'
                      ? 'New operator? Register here'
                      : 'Already registered? Login here'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
