'use client'

import { logout } from '@/app/auth/actions'
import { BarChart2, BookOpen, CalendarDays, Home, Layers, LogOut, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/flashcards', label: 'Flashcards', icon: Layers },
    { href: '/weekly', label: 'Words of the Week', icon: CalendarDays },
    { href: '/bank', label: 'Word Bank', icon: BookOpen },
    { href: '/progress', label: 'Progress', icon: BarChart2 },
]

type Props = {
    userName: string
}

export default function Sidebar({ userName }: Props) {
    const pathname = usePathname()
    const { theme, setTheme } = useTheme()

    return (
        <aside className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-60 bg-surface border-r border-border z-40">
            {/* Logo */}
            <div className="h-16 px-6 flex items-center border-b border-border shrink-0">
                <span className="text-xl font-bold text-foreground tracking-tight">Emrise</span>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                {links.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${active
                                ? 'bg-secondary text-secondary-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                        >
                            <Icon size={18} strokeWidth={active ? 2.5 : 1.75} />
                            {label}
                        </Link>
                    )
                })}
            </nav>

            {/* User + logout */}
            <div className="px-4 py-4 border-t border-border space-y-3">
                {/* Theme toggle */}
                <div className="flex justify-end">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        title="Toggle theme"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                        {theme === 'dark' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
                    </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-foreground truncate">{userName}</span>
                    </div>
                    <form action={logout}>
                        <button
                            type="submit"
                            title="Sign out"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        >
                            <LogOut size={16} strokeWidth={1.75} />
                        </button>
                    </form>
                </div>
            </div>
        </aside>
    )
}
