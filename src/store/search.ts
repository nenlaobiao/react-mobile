import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_HISTORY = 10

interface SearchState {
    history: string[]
    addHistory: (keyword: string) => void
    removeHistory: (keyword: string) => void
    clearHistory: () => void
}

export const useSearchStore = create<SearchState>()(persist(
    (set) => ({
        history: [],
        addHistory: (keyword) => set((state) => {
            const filtered = state.history.filter(item => item !== keyword)
            filtered.unshift(keyword)
            return { history: filtered.slice(0, MAX_HISTORY) }
        }),
        removeHistory: (keyword) => set((state) => ({
            history: state.history.filter(item => item !== keyword)
        })),
        clearHistory: () => set({ history: [] }),
    }),
    {
        name: 'search-storage',
    }
))
