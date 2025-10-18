'use client';

import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './navbar.module.css';

export default function Navbar() {
  const supabase = createClient();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current user on mount
    supabase.auth.getUser().then(({ data }) => setUser(data?.user));

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/login');
  };

  return (
    <nav className={styles.navbar}>
      <div>
        <Link href="/" style={{ marginRight: '1rem' }}>
          Home
        </Link>
        <Link href="/about">About</Link>
      </div>

      <div>
        {user ? (
          <>
            <Link href="/dashboard" style={{ marginRight: '1rem' }}>
              Dashboard
            </Link>
            <button type="button" onClick={handleSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            <Link href="/login" style={{ marginRight: '1rem' }}>
              Log In
            </Link>
            <Link href="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}