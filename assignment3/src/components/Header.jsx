import { useSearchStore } from '../store/searchStore'
import { useCartStore } from '../store/cartStore'
import { useLikedStore } from '../store/likedStore'

export default function Header({ onOpenCart, onOpenLiked }) {
  const query = useSearchStore((s) => s.query)
  const setQuery = useSearchStore((s) => s.setQuery)
  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.qty, 0))
  const likedCount = useLikedStore((s) => s.items.length)

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center gap-4 px-4 py-3">
        <h1 className="text-xl font-bold text-purple-700 whitespace-nowrap">
          shopwithbingus
        </h1>

        <div className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          onClick={onOpenLiked}
          className="relative text-2xl px-2"
          aria-label="Liked items"
        >
          ♥
          {likedCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {likedCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenCart}
          className="relative text-2xl px-2"
          aria-label="Cart"
        >
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
