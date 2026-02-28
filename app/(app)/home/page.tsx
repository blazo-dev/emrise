import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function HomePage() {
    const supabase = await createServerSupabaseClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    const { data: profile } = await supabase
        .from('users')
        .select('name, words_learned, cards_reviewed, streak')
        .eq('id', user!.id)
        .single()

    return (
        <div className="px-6 py-8 max-w-3xl">
            <h1 className="text-2xl font-bold text-foreground">
                Hello, {profile?.name ?? 'Emily'}! 👋
            </h1>
            <p className="mt-1 text-muted-foreground text-sm">Welcome back to Emrise.</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="bg-surface rounded-2xl border border-border px-4 py-5">
                    <p className="text-2xl font-bold text-foreground">{profile?.words_learned ?? 0}</p>
                    <p className="text-xs text-muted-foreground mt-1">Words learned</p>
                </div>
                <div className="bg-surface rounded-2xl border border-border px-4 py-5">
                    <p className="text-2xl font-bold text-foreground">{profile?.cards_reviewed ?? 0}</p>
                    <p className="text-xs text-muted-foreground mt-1">Cards reviewed</p>
                </div>
                <div className="bg-surface rounded-2xl border border-border px-4 py-5">
                    <p className="text-2xl font-bold text-foreground">{profile?.streak ?? 0}</p>
                    <p className="text-xs text-muted-foreground mt-1">Day streak</p>
                </div>
            </div>
        </div>
    )
}
