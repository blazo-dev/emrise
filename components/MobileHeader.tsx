'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function MobileHeader() {
    const { theme, setTheme } = useTheme()

    return (
        <header className="md:hidden sticky top-0 z-40 bg-surface border-b border-border flex items-center justify-between h-14 px-5">
            <span className="text-lg font-bold text-foreground tracking-tight">Emrise</span>
            <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                title="Toggle theme"
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
                {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
            </button>
        </header>
    )
}
