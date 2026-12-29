import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuid } from 'uuid'
import type { Reflection, Mood, View } from './types'

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2)
}

function similarity(a: string, b: string, tagsA: string[], tagsB: string[]): number {
  const tokensA = new Set(tokenize(a))
  const tokensB = new Set(tokenize(b))
  let overlap = 0
  for (const t of tokensA) if (tokensB.has(t)) overlap++
  const tagOverlap = tagsA.filter((t) => tagsB.includes(t)).length
  const union = tokensA.size + tokensB.size - overlap || 1
  return (overlap / union) * 0.7 + (tagOverlap / Math.max(tagsA.length + tagsB.length, 1)) * 0.3
}

interface State {
  reflections: Reflection[]
  view: View
  selectedId: string | null
  draft: string
  draftMood: Mood
  draftTags: string
  addReflection: () => void
  setDraft: (body: string) => void
  setDraftMood: (m: Mood) => void
  setDraftTags: (t: string) => void
  setView: (v: View) => void
  select: (id: string | null) => void
  deleteReflection: (id: string) => void
  getEchoes: (body: string, tags: string[]) => Reflection[]
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      reflections: [],
      view: 'write',
      selectedId: null,
      draft: '',
      draftMood: 'calm',
      draftTags: '',

      setDraft: (body) => set({ draft: body }),
      setDraftMood: (m) => set({ draftMood: m }),
      setDraftTags: (t) => set({ draftTags: t }),
      setView: (v) => set({ view: v, selectedId: null }),
      select: (id) => set({ selectedId: id, view: id ? 'detail' : 'feed' }),

      getEchoes: (body, tags) => {
        const { reflections } = get()
        if (!body.trim()) return []
        return reflections
          .map((r) => ({ r, score: similarity(body, r.body, tags, r.tags) }))
          .filter((x) => x.score > 0.12)
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .map((x) => x.r)
      },

      addReflection: () => {
        const { draft, draftMood, draftTags, reflections, getEchoes } = get()
        if (!draft.trim()) return
        const tags = draftTags
          .split(/[,#\s]+/)
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
        const echoes = getEchoes(draft, tags).map((e) => e.id)
        const newR: Reflection = {
          id: uuid(),
          body: draft.trim(),
          mood: draftMood,
          tags,
          createdAt: new Date().toISOString(),
          echoes,
        }
        set({
          reflections: [newR, ...reflections],
          draft: '',
          draftTags: '',
          view: 'feed',
        })
      },

      deleteReflection: (id) =>
        set((s) => ({
          reflections: s.reflections.filter((r) => r.id !== id),
          selectedId: s.selectedId === id ? null : s.selectedId,
          view: s.selectedId === id ? 'feed' : s.view,
        })),
    }),
    { name: 'echoes-storage' }
  )
)
