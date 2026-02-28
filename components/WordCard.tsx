'use client'

import { markAsLearned } from '@/app/(app)/bank/actions'
import { useTransition } from 'react'

type Props = {
    id: number
    word: string
    translation: string
    phonetic: string
    example: string
    learned: boolean
}

export default function WordCard({ id, word, translation, phonetic, example, learned }: Props) {
    const [isPending, startTransition] = useTransition()

    function handleMark() {
        startTransition(() => {
            markAsLearned(id)
        })
    }

    return (
        <div
            className={`rounded-2xl border transition-all ${learned
                ? 'bg-muted border-border'
                : 'bg-surface border-border shadow-sm hover:shadow-md'
                }`}
        >
            <div className="px-6 py-5 flex items-center gap-6">
                {/* Left: word info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 flex-wrap">
                        <span className={`text-xl font-bold tracking-tight ${learned ? 'text-muted-foreground' : 'text-foreground'
                            }`}>
                            {word}
                        </span>
                        <span className="text-sm text-muted-foreground font-mono">[ {phonetic} ]</span>
                        <span className={`text-sm ${learned ? 'text-muted-foreground' : 'text-muted-foreground'
                            }`}>
                            {translation}
                        </span>
                    </div>
                    <p className={`text-sm mt-1.5 italic ${learned ? 'text-muted-foreground/60' : 'text-muted-foreground'
                        }`}>
                        &ldquo;{example}&rdquo;
                    </p>
                </div>

                {/* Right: action */}
                <div className="shrink-0">
                    {learned ? (
                        <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            Learned
                        </span>
                    ) : (
                        <button
                            onClick={handleMark}
                            disabled={isPending}
                            className="text-sm font-medium px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/90 active:scale-95 transition disabled:opacity-40"
                        >
                            {isPending ? 'Saving...' : 'Mark as learned'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
