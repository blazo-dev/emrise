import { logout } from '@/app/auth/actions'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function HomePage() {
    const supabase = await createServerSupabaseClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    const { data: profile } = await supabase
        .from('users')
        .select('name')
        .eq('id', user!.id)
        .single()

    return (
        <main className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-4">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-stone-800">
                    Hello, {profile?.name ?? 'Emily'}! 👋
                </h1>
                <p className="mt-2 text-stone-500 text-sm">Emrise is under construction.</p>
            </div>

            <form action={logout} className="mt-8">
                <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-stone-200 text-stone-700 text-sm font-medium hover:bg-stone-300 transition"
                >
                    Sign out
                </button>
            </form>
        </main>
    )
}
