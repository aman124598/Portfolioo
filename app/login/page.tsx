'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return <main className="studio signin">
    <section>
      <a href="/" className="brand" aria-label="Aman home">a<span>.</span></a>
      <h1>Sign in</h1>
      <p>Manage your portfolio and writing.</p>
      <form onSubmit={handleSubmit}>
        <label>Username<input required autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)}/></label>
        <label>Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
      </form>
      <a href="/">Back to portfolio</a>
    </section>
    <img src="/knot.svg" alt=""/>
  </main>
}
