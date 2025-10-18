// src/app/login/page.jsx
'use client';

import { createClient } from '@/utils/supabase/client';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_IN') {
          router.push('/');
        }
      }
    );
    return () => subscription.unsubscribe();
  }, [supabase, router]);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Login</h2>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        theme="light"
        view="sign_in"
        showLinks={false} // Disable all built-in links
      />
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <p>Forgot your password? <Link href="/forgot-password">Reset</Link></p>
        <p>Don't have an account? <Link href="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}
