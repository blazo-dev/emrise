import BottomNav from '@/components/BottomNav'
import MobileHeader from '@/components/MobileHeader'
import Sidebar from '@/components/Sidebar'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createServerSupabaseClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) redirect('/auth')

    const { data: profile } = await supabase
        .from('users')
        .select('name')
        .eq('id', user.id)
        .single()

    const userName = profile?.name ?? 'User'

    return (
        <div className="min-h-screen bg-background">
            <Sidebar userName={userName} />

            {/* Main content — offset by sidebar on desktop */}
            <main className="md:pl-60 pb-20 md:pb-0 min-h-screen">
                <MobileHeader />
                {children}
            </main>

            <BottomNav />
        </div>
    )
}
