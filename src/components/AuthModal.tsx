import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock, Mail, User, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { email: string; name?: string; id?: string }) => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        const { user } = await signIn(formData.email, formData.password);
        if (user) {
          toast.success('Access granted. Welcome back, Operator.');
          onSuccess({ 
            id: user.id,
            email: user.email || formData.email, 
            name: user.user_metadata?.display_name 
          });
        }
      } else {
        if (formData.password.length < 6) {
          toast.error('Access code must be at least 6 characters.');
          setIsLoading(false);
          return;
        }
        const { user } = await signUp(formData.email, formData.password, formData.name);
        if (user) {
          toast.success('Registration complete. Welcome to The Matrix.');
          onSuccess({ 
            id: user.id,
            email: user.email || formData.email, 
            name: formData.name || user.email?.split('@')[0] 
          });
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      if (error.message?.includes('Invalid login credentials')) {
        toast.error('Invalid credentials. Verify email and access code.');
      } else if (error.message?.includes('already registered')) {
        toast.error('Email already registered. Use Access System instead.');
      } else {
        toast.error(error.message || 'Authentication failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-primary/30 shadow-glow sm:max-w-md">
        <div className="absolute inset-0 bg-gradient-glow opacity-50 pointer-events-none" />
        
        <DialogHeader className="relative">
          <DialogTitle className="font-display text-2xl font-bold text-foreground text-center">
            {mode === 'login' ? 'OPERATOR ACCESS' : 'SYSTEM REGISTRATION'}
          </DialogTitle>
          <p className="text-muted-foreground text-center text-sm mt-2">
            {mode === 'login' 
              ? 'Enter your credentials to access The Leadership Matrix' 
              : 'Initialize your operator profile'}
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 relative mt-4">
          {mode === 'register' && (
            <div className="space-y-2 animate-fade-in-up">
              <Label htmlFor="name" className="text-muted-foreground text-xs uppercase tracking-wider">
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
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-muted-foreground text-xs uppercase tracking-wider">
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
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-muted-foreground text-xs uppercase tracking-wider">
              Access Code
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                variant="matrix"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="pl-10"
                required
                minLength={6}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              <>
                {mode === 'login' ? 'ACCESS SYSTEM' : 'INITIALIZE PROFILE'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {mode === 'login' 
                ? "New operator? Register here" 
                : "Already registered? Access here"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
