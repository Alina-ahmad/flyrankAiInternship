import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useLikedStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggleLike: (product) => {
        const exists = get().items.find((i) => i.id === product.id)
        if (exists) {
          set({ items: get().items.filter((i) => i.id !== product.id) })
        } else {
          set({ items: [...get().items, product] })
        }
      },

      isLiked: (id) => !!get().items.find((i) => i.id === id),

      clearLiked: () => set({ items: [] }),
    }),
    { name: 'liked-storage' }
  )
)
