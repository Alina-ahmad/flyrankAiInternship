import { useCartStore } from '../store/cartStore'
import { useLikedStore } from '../store/likedStore'

export default function ProductModal({ product, onClose }) {
  const addToCart = useCartStore((s) => s.addToCart)
  const isLiked = useLikedStore((s) => s.isLiked(product.id))
  const toggleLike = useLikedStore((s) => s.toggleLike)

  return (
    <div
      className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-xl bg-white/80 rounded-full w-8 h-8 z-10"
        >
          ✕
        </button>

        <div className="bg-gray-100 aspect-square">
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="w-full h-full object-cover"
            onError={(e) => (e.target.src = 'https://placehold.co/400x400?text=No+Image')}
          />
        </div>

        <div className="p-6 flex flex-col gap-3">
          <h2 className="text-lg font-bold">{product.title}</h2>
          <p className="text-purple-700 text-2xl font-bold">${product.price}</p>
          <p className="text-sm text-gray-600 flex-1 overflow-y-auto max-h-40">
            {product.description}
          </p>

          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                addToCart(product)
                onClose()
              }}
              className="flex-1 bg-purple-600 text-white rounded-full py-2 hover:bg-purple-700"
            >
              Add to cart
            </button>
            <button
              onClick={() => toggleLike(product)}
              className={`text-2xl px-3 border rounded-full ${
                isLiked ? 'text-purple-600 border-purple-300' : 'text-gray-300 border-gray-200'
              }`}
            >
              ♥
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
