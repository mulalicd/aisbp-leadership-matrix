import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock, Eye, EyeOff, Check, X, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import MatrixBackground from '@/components/MatrixBackground';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';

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
    {met ? <Check className="w-3 h-3 text-accent-green" /> : <X className="w-3 h-3 text-muted-foreground" />}
    <span className={met ? 'text-accent-green' : 'text-muted-foreground'}>{label}</span>
  </div>
);

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isValidSession, setIsValidSession] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const passwordStrength = getPasswordStrength(password);

  useEffect(() => {
    // Check if this is a valid recovery session
    const checkSession = async () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.replace('#', ''));
      const type = params.get('type');

      if (type === 'recovery') {
        setIsValidSession(true);
      } else {
        // Also check if there's already an active session from the recovery link
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setIsValidSession(true);
        }
      }
      setIsChecking(false);
    };

    // Listen for PASSWORD_RECOVERY event
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsValidSession(true);
        setIsChecking(false);
      }
    });

    checkSession();
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isPasswordStrong(passwordStrength)) {
      toast.error('Password does not meet all strength requirements.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setIsSuccess(true);
      toast.success('Password updated successfully!');
      setTimeout(() => navigate('/'), 3000);
    } catch (error: any) {
      console.error('Password update error:', error);
      toast.error(error.message || 'Failed to update password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4">
      <MatrixBackground />
      <Card className="w-full max-w-md bg-card border-border shadow-elevated relative z-10">
        <div className="w-full h-1 bg-primary rounded-t-lg" />
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <a href="https://aisbp.ai-studio.wiki/" target="_blank" rel="noopener noreferrer">
              <img src={aisbpLogo} alt="AISBP Framework" className="h-10 w-auto hover:opacity-80 transition-opacity" />
            </a>
          </div>
          <div>
            <CardTitle className="font-display text-2xl font-bold text-foreground">
              {isSuccess ? 'PASSWORD UPDATED' : !isValidSession ? 'INVALID LINK' : 'SET NEW PASSWORD'}
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm mt-1">
              {isSuccess
                ? 'Your password has been changed. Redirecting...'
                : !isValidSession
                ? 'This password reset link is invalid or has expired.'
                : 'Create a strong, unique password for your account'}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-accent-green/10 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-accent-green" />
              </div>
              <p className="text-sm text-muted-foreground">
                Redirecting to login...
              </p>
            </div>
          ) : !isValidSession ? (
            <div className="text-center py-4 space-y-4">
              <Button variant="hero" size="lg" className="w-full" onClick={() => navigate('/')}>
                Return to Login
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="new-password" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                  New Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    variant="matrix"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    minLength={8}
                    autoComplete="new-password"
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

                {password.length > 0 && (
                  <div className="grid grid-cols-2 gap-1 pt-1">
                    <PasswordRule met={passwordStrength.hasMinLength} label="8+ characters" />
                    <PasswordRule met={passwordStrength.hasUppercase} label="Uppercase" />
                    <PasswordRule met={passwordStrength.hasLowercase} label="Lowercase" />
                    <PasswordRule met={passwordStrength.hasNumber} label="Number" />
                    <PasswordRule met={passwordStrength.hasSymbol} label="Symbol" />
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirm-password" className="text-muted-foreground text-xs uppercase tracking-wider font-mono">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    variant="matrix"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-destructive mt-1">Passwords do not match</p>
                )}
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isLoading || !isPasswordStrong(passwordStrength) || password !== confirmPassword}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    UPDATE PASSWORD
                    <ShieldCheck className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;
