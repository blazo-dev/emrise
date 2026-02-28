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
        <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                {/* Logo / Brand */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-stone-800 tracking-tight">Emrise</h1>
                    <p className="mt-2 text-stone-500 text-sm">Learn English at your own pace</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
                    {/* Tab toggle */}
                    <div className="flex rounded-xl bg-stone-100 p-1 mb-6">
                        <button
                            type="button"
                            onClick={() => setMode('login')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'login'
                                ? 'bg-white text-stone-800 shadow-sm'
                                : 'text-stone-500 hover:text-stone-700'
                                }`}
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode('register')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'register'
                                ? 'bg-white text-stone-800 shadow-sm'
                                : 'text-stone-500 hover:text-stone-700'
                                }`}
                        >
                            Sign up
                        </button>
                    </div>

                    {/* Login Form */}
                    {mode === 'login' && (
                        <form action={loginAction} className="space-y-4">
                            <div>
                                <label htmlFor="login-email" className="block text-sm font-medium text-stone-700 mb-1">
                                    Email
                                </label>
                                <input
                                    id="login-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="hello@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="login-password" className="block text-sm font-medium text-stone-700 mb-1">
                                    Password
                                </label>
                                <input
                                    id="login-password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 transition"
                                />
                            </div>

                            {loginError && (
                                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                                    {loginError.message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loginPending}
                                className="w-full py-2.5 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 active:bg-stone-900 transition disabled:opacity-60"
                            >
                                {loginPending ? 'Signing in...' : 'Sign in'}
                            </button>
                        </form>
                    )}

                    {/* Register Form */}
                    {mode === 'register' && (
                        <form action={registerAction} className="space-y-4">
                            <div>
                                <label htmlFor="register-name" className="block text-sm font-medium text-stone-700 mb-1">
                                    Full name
                                </label>
                                <input
                                    id="register-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    placeholder="Emily"
                                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="register-email" className="block text-sm font-medium text-stone-700 mb-1">
                                    Email
                                </label>
                                <input
                                    id="register-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="hello@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="register-password" className="block text-sm font-medium text-stone-700 mb-1">
                                    Password
                                </label>
                                <input
                                    id="register-password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    placeholder="At least 6 characters"
                                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 transition"
                                />
                            </div>

                            {registerError && (
                                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                                    {registerError.message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={registerPending}
                                className="w-full py-2.5 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 active:bg-stone-900 transition disabled:opacity-60"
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
