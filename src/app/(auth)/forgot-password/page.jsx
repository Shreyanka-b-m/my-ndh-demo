// src/app/forgot-password/page.jsx
'use client';

import { createClient } from '@/utils/supabase/client';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    // This effect ensures a logged-in user doesn't see the password reset page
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
      <h2>Forgot Password</h2>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        theme="light"
        view="forgotten_password" // This prop is key to showing the password reset form
        showLinks={false} // Disable built-in links
      />
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <p>Remember your password? <Link href="/login">Log in</Link></p>
      </div>
    </div>
  );
}
