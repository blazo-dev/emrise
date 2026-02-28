'use client'

import { BarChart2, BookOpen, CalendarDays, Home, Layers } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/flashcards', label: 'Flashcards', icon: Layers },
    { href: '/weekly', label: 'Words of the Week', icon: CalendarDays },
    { href: '/bank', label: 'Word Bank', icon: BookOpen },
    { href: '/progress', label: 'Progress', icon: BarChart2 },
]

export default function BottomNav() {
    const pathname = usePathname()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border flex md:hidden">
            {links.map(({ href, label, icon: Icon }) => {
                const active = pathname === href
                return (
                    <Link
                        key={href}
                        href={href}
                        className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 text-[10px] font-medium transition-colors ${active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        <Icon
                            size={20}
                            strokeWidth={active ? 2.5 : 1.75}
                        />
                        <span className="truncate max-w-14.5 text-center leading-tight">{label}</span>
                    </Link>
                )
            })}
        </nav>
    )
}
