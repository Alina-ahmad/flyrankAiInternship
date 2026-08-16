import { useLikedStore } from '../store/likedStore'
import { useCartStore } from '../store/cartStore'

export default function LikedDrawer({ onClose }) {
  const items = useLikedStore((s) => s.items)
  const toggleLike = useLikedStore((s) => s.toggleLike)
  const addToCart = useCartStore((s) => s.addToCart)

  return (
    <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-lg">Liked Items</h2>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {items.length === 0 && (
            <p className="text-gray-500 text-center mt-10">No liked items yet.</p>
          )}

          {items.map((item) => (
            <div key={item.id} className="flex gap-3 items-center">
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-16 h-16 object-cover rounded-lg bg-gray-100"
              />
              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                <p className="text-purple-700 font-bold text-sm">${item.price}</p>
              </div>
              <button
                onClick={() => addToCart(item)}
                className="text-xs bg-purple-600 text-white rounded-full px-3 py-1"
              >
                Add
              </button>
              <button
                onClick={() => toggleLike(item)}
                className="text-purple-600 text-xl"
              >
                ♥
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
