# LOGIN FORM — Instrukcije za reprodukciju

**Naziv aplikacije:** AI Solved Business Problems  
**Tip:** Login-only autentifikacija (bez registracije — korisnici se kreiraju od strane admina)

---

## 1. PREGLED SISTEMA

Sistem koristi **Supabase Auth** (putem Lovable Cloud) sa sljedećim komponentama:

1. **AuthModal** — Dialog-baziran login form (email + password)
2. **Forgot Password** flow unutar istog modala
3. **ResetPassword stranica** — `/reset-password` ruta za postavljanje novog passworda
4. **useAuth hook** — Centralizirani auth state management

**BITNO:** Nema Sign Up forme. Korisnici se kreiraju isključivo od strane administratora. Login forma prikazuje poruku: *"Access credentials are provided after verified payment. Contact your administrator for access."*

---

## 2. DESIGN SISTEM

### Fontovi
```css
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Roboto+Mono:wght@400;500;600;700&display=swap');
```
- **Display/Naslovi:** Oswald (font-display klasa)
- **Body:** Inter
- **Data/Labels:** Roboto Mono (font-mono klasa)

### Boje (HSL format u CSS varijablama)
```css
:root {
  --background: 0 0% 98%;
  --foreground: 0 0% 7%;
  --card: 0 0% 100%;
  --primary: 0 84% 44%;           /* Crvena */
  --primary-foreground: 0 0% 100%;
  --muted: 0 0% 94%;
  --muted-foreground: 0 0% 45%;
  --border: 0 0% 88%;
  --input: 0 0% 90%;
  --ring: 0 84% 44%;
  --destructive: 0 72% 51%;
  --accent-green: 152 60% 36%;    /* Za success indikatore */
  --shadow-elevated: 0 4px 12px hsl(0 0% 0% / 0.08);
}
```

### Komponente (shadcn/ui bazirane)
Koristi shadcn/ui komponente: `Dialog`, `Button`, `Input`, `Label`, `Card`.

#### Input varijante (CVA):
```typescript
const inputVariants = cva(
  "flex w-full rounded-sm text-sm transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "h-10 border border-input bg-background px-3 py-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        matrix: "h-12 bg-muted/30 border border-border px-4 py-3 font-mono text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
```
**Login forma koristi `variant="matrix"` za sva input polja.**

#### Button varijante:
```typescript
hero: "bg-primary text-primary-foreground font-display tracking-wider font-semibold shadow-md hover:bg-primary/90 hover:shadow-lg active:scale-[0.98]"
outline: "border border-foreground/20 bg-transparent text-foreground hover:bg-foreground/5 hover:border-foreground/40"
```

---

## 3. AUTH MODAL (Login forma)

### Struktura
```
Dialog (shadcn)
├── Red accent bar (w-full h-1 bg-primary)
├── Logo (sa linkom na eksterni sajt — opcionalno)
├── DialogHeader
│   ├── DialogTitle: "OPERATOR ACCESS" (font-display, text-2xl, bold, centered)
│   └── DialogDescription: "Enter your credentials to access AI Solved Business Problems"
├── Login Form
│   ├── Email polje (sa Mail ikonom lijevo)
│   ├── Password polje (sa Lock ikonom lijevo, Eye/EyeOff toggle desno)
│   ├── "Forgot password?" link (iznad password polja, desno)
│   ├── Submit button: "ACCESS SYSTEM" (variant="hero", size="lg", full width)
│   └── Info tekst o admin pristupu
└── Forgot Password Form (alternativni prikaz unutar istog modala)
    ├── Email polje
    ├── Submit: "SEND RESET LINK"
    ├── Success stanje sa Check ikonom
    └── "Back to Login" link
```

### Props
```typescript
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { email: string; name?: string; id?: string }) => void;
}
```

### State management
```typescript
const [mode, setMode] = useState<'login' | 'forgot-password'>('login');
const [isLoading, setIsLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const [formData, setFormData] = useState({ email: '', password: '' });
const [emailError, setEmailError] = useState('');
const [resetSent, setResetSent] = useState(false);
```

### Email validacija (client-side)
```typescript
const validateEmail = useCallback((email: string) => {
  if (!email) { setEmailError(''); return; }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  setEmailError(emailRegex.test(email) ? '' : 'Please enter a valid email address');
}, []);
```

### Login logika
```typescript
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
```

### Forgot Password logika
```typescript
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
    toast.error(error.message || 'Failed to send reset email. Please try again.');
  } finally {
    setIsLoading(false);
  }
};
```

### Mode switch (čuva email između modova)
```typescript
const switchMode = (newMode: 'login' | 'forgot-password') => {
  setMode(newMode);
  setFormData({ email: formData.email, password: '' });
  setEmailError('');
  setShowPassword(false);
  setResetSent(false);
};
```

### UI detalji
- **Email input:** `pl-10` (za ikonu), `autoComplete="email"`
- **Password input:** `pl-10 pr-10` (ikone obje strane), `minLength={8}`, `autoComplete="current-password"`
- **Loading stanje:** Loader2 ikona sa `animate-spin` + tekst "Authenticating..." / "Sending..."
- **Submit disabled kada:** `isLoading || !!emailError` (login) ili `isLoading || !!emailError || !formData.email` (reset)
- **Ikone:** lucide-react — `Mail`, `Lock`, `ArrowRight`, `Loader2`, `Eye`, `EyeOff`, `Check`, `ArrowLeft`

---

## 4. useAuth HOOK

```typescript
import { useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // PRVO postavi listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );
    // ONDA provjeri postojeću sesiju
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut({ scope: 'global' });
    if (!error) return;
    const message = error.message?.toLowerCase() || '';
    const isMissingSession =
      message.includes('session_not_found') ||
      message.includes('auth session missing') ||
      (message.includes('session') && message.includes('not exist'));
    if (!isMissingSession) throw error;
    // Fallback: očisti lokalno
    const { error: localError } = await supabase.auth.signOut({ scope: 'local' });
    if (localError) throw localError;
  };

  return { user, session, loading, signIn, signOut };
};
```

**KRITIČNO:** `onAuthStateChange` se postavlja PRIJE `getSession()` poziva da se izbjegne race condition.

**Sign Out:** Koristi `scope: 'global'` sa fallback na `scope: 'local'` ako server sesija ne postoji.

---

## 5. RESET PASSWORD STRANICA (`/reset-password`)

### Ruta u App.tsx
```tsx
<Route path="/reset-password" element={<ResetPassword />} />
```

### Funkcionalnost
1. **Provjera validnosti sesije:** Čita `window.location.hash` za `type=recovery` parametar. Također sluša `PASSWORD_RECOVERY` event.
2. **Password strength validacija:**
   - Minimum 8 karaktera
   - Uppercase slovo
   - Lowercase slovo
   - Broj
   - Specijalni karakter
3. **Confirm password** polje sa real-time match provjera
4. **Vizualni indikatori:** Zelena kvačica (Check) / siva X za svako pravilo
5. **Submit:** `supabase.auth.updateUser({ password })`, redirect na `/` nakon 3 sekunde
6. **Invalid link stanje:** Prikazuje poruku + "Return to Login" button
7. **Success stanje:** ShieldCheck ikona + "Redirecting to login..." tekst

### Layout
- Full-screen sa `MatrixBackground` pozadinom
- Centrirana `Card` komponenta (`max-w-md`)
- Red accent bar na vrhu kartice

---

## 6. TOAST NOTIFIKACIJE

Koristi `sonner` biblioteku:
```typescript
import { toast } from 'sonner';

// Success
toast.success('Access granted. Welcome back.');
toast.success('Password reset link sent. Check your inbox.');
toast.success('Password updated successfully!');

// Error
toast.error('Invalid credentials. Please check your username and password.');
toast.error('Email not confirmed. Please check your inbox for the verification link.');
toast.error('Failed to send reset email. Please try again.');
toast.error('Password does not meet all strength requirements.');
toast.error('Passwords do not match.');
```

---

## 7. POTREBNE ZAVISNOSTI

```json
{
  "@supabase/supabase-js": "^2.89.0",
  "react-router-dom": "^6.30.1",
  "sonner": "^1.7.4",
  "lucide-react": "^0.462.0",
  "class-variance-authority": "^0.7.1",
  "framer-motion": "^12.35.1"
}
```

Plus shadcn/ui komponente: `dialog`, `button`, `input`, `label`, `card`, `toaster`, `sonner`, `tooltip`.

---

## 8. CHECKLIST ZA IMPLEMENTACIJU

- [ ] Kreirati Lovable Cloud (Supabase) projekat sa Auth enabled
- [ ] **NE** uključivati auto-confirm email (korisnici moraju potvrditi email)
- [ ] Kreirati `profiles` tabelu sa `user_id` referencom
- [ ] Implementirati `useAuth` hook tačno prema specifikaciji
- [ ] Kreirati `AuthModal` komponentu sa login + forgot password modovima
- [ ] Kreirati `/reset-password` stranicu sa password strength validacijom
- [ ] Dodati rute u `App.tsx`
- [ ] Koristiti `variant="matrix"` za input polja
- [ ] Koristiti `variant="hero"` za submit buttone
- [ ] Testirati: Login → success toast → redirect
- [ ] Testirati: Login → wrong credentials → error toast
- [ ] Testirati: Forgot password → email sent → success state
- [ ] Testirati: Reset password → strength rules → update → redirect
- [ ] Testirati: Sign out → global scope → fallback na local
- [ ] Zamijeni sve reference na "The Leadership Matrix" sa "AI Solved Business Problems"
