import WordCard from '@/components/WordCard'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

const TOTAL_WORDS = 1000

export default async function BankPage() {
    const supabase = await createServerSupabaseClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) redirect('/auth')

    // Get all unlocked words for this user, including learned status
    const { data: userWords } = await supabase
        .from('user_words')
        .select(`
      learned,
      unlocked_at,
      learned_at,
      word:words (
        id,
        word,
        translation,
        phonetic,
        example_sentence,
        frequency_order
      )
    `)
        .eq('user_id', user.id)
        .eq('unlocked', true)
        .order('frequency_order', { referencedTable: 'words', ascending: true })
    // Get the user's words_learned count
    const { data: profile } = await supabase
        .from('users')
        .select('words_learned')
        .eq('id', user.id)
        .single()

    const wordsLearned = profile?.words_learned ?? 0
    const wordsUnlocked = userWords?.length ?? 0
    const wordsLocked = TOTAL_WORDS - wordsUnlocked

    return (
        <div>
            {/* Top bar */}
            <div className="bg-surface border-b border-border sticky top-14 md:top-0 z-10">
                <div className="h-16 max-w-3xl mx-auto px-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-foreground">Word Bank</h1>
                        <p className="text-muted-foreground text-xs mt-0.5">Learn words one by one, in order.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-lg font-bold text-foreground leading-none">{wordsLearned}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">learned</p>
                        </div>
                        <div className="w-px h-8 bg-border" />
                        <div className="text-right">
                            <p className="text-lg font-bold text-muted-foreground leading-none">{wordsLocked}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">to unlock</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Word list */}
            <div className="max-w-3xl mx-auto px-6 py-6 space-y-3">
                {userWords?.map((uw) => {
                    const raw = uw.word
                    const w = (Array.isArray(raw) ? raw[0] : raw) as {
                        id: number
                        word: string
                        translation: string
                        phonetic: string
                        example_sentence: string
                        frequency_order: number
                    } | null
                    if (!w) return null
                    return (
                        <WordCard
                            key={w.id}
                            id={w.id}
                            word={w.word}
                            translation={w.translation}
                            phonetic={w.phonetic}
                            example={w.example_sentence}
                            learned={uw.learned}
                        />
                    )
                })}

                {wordsUnlocked === 0 && (
                    <p className="text-center text-stone-400 text-sm py-12">
                        No words unlocked yet.
                    </p>
                )}

                {/* Locked words hint */}
                {wordsLocked > 0 && (
                    <div className="text-center py-8">
                        <div className="inline-flex items-center gap-2 bg-muted text-muted-foreground text-sm px-4 py-2.5 rounded-full">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            {wordsLocked.toLocaleString()} word{wordsLocked !== 1 ? 's' : ''} waiting to be unlocked
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
