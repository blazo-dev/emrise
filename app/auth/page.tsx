'use client'

import { useActionState, useState } from 'react'
import { login, register, type AuthError } from './actions'

export default function AuthPage() {
    const [mode, setMode] = useState<'login' | 'register'>('login')

    const [loginError, loginAction, loginPending] = useActionState<AuthError | null, FormData>(
        login,
        null
    )
    const [registerError, registerAction, registerPending] = useActionState<AuthError | null, FormData>(
        register,
        null
    )

    return (
        <main className="min-h-screen bg-background flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                {/* Logo / Brand */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-foreground tracking-tight">Emrise</h1>
                    <p className="mt-2 text-muted-foreground text-sm">Learn English at your own pace</p>
                </div>

                {/* Card */}
                <div className="bg-surface rounded-2xl shadow-sm border border-border p-6">
                    {/* Tab toggle */}
                    <div className="flex rounded-xl bg-muted p-1 mb-6">
                        <button
                            type="button"
                            onClick={() => setMode('login')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'login'
                                ? 'bg-surface text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode('register')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'register'
                                ? 'bg-surface text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Sign up
                        </button>
                    </div>

                    {/* Login Form */}
                    {mode === 'login' && (
                        <form action={loginAction} className="space-y-4">
                            <div>
                                <label htmlFor="login-email" className="block text-sm font-medium text-foreground mb-1">
                                    Email
                                </label>
                                <input
                                    id="login-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="hello@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="login-password" className="block text-sm font-medium text-foreground mb-1">
                                    Password
                                </label>
                                <input
                                    id="login-password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                                />
                            </div>

                            {loginError && (
                                <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-2.5">
                                    {loginError.message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loginPending}
                                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 active:bg-primary/80 transition disabled:opacity-60"
                            >
                                {loginPending ? 'Signing in...' : 'Sign in'}
                            </button>
                        </form>
                    )}

                    {/* Register Form */}
                    {mode === 'register' && (
                        <form action={registerAction} className="space-y-4">
                            <div>
                                <label htmlFor="register-name" className="block text-sm font-medium text-foreground mb-1">
                                    Full name
                                </label>
                                <input
                                    id="register-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    placeholder="Emily"
                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="register-email" className="block text-sm font-medium text-foreground mb-1">
                                    Email
                                </label>
                                <input
                                    id="register-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="hello@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="register-password" className="block text-sm font-medium text-foreground mb-1">
                                    Password
                                </label>
                                <input
                                    id="register-password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    placeholder="At least 6 characters"
                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                                />
                            </div>

                            {registerError && (
                                <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-2.5">
                                    {registerError.message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={registerPending}
                                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 active:bg-primary/80 transition disabled:opacity-60"
                            >
                                {registerPending ? 'Creating account...' : 'Create account'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </main>
    )
}
