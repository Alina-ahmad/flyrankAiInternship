import { useLikedStore } from '../store/likedStore'
import { useCartStore } from '../store/cartStore'

export default function ProductCard({ product, onOpen }) {
  const isLiked = useLikedStore((s) => s.isLiked(product.id))
  const toggleLike = useLikedStore((s) => s.toggleLike)
  const addToCart = useCartStore((s) => s.addToCart)

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
      <div
        onClick={() => onOpen(product)}
        className="cursor-pointer aspect-square bg-gray-100 overflow-hidden"
      >
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-cover hover:scale-105 transition"
          onError={(e) => (e.target.src = 'https://placehold.co/400x400?text=No+Image')}
        />
      </div>

      <div className="p-3 flex flex-col gap-1 flex-1">
        <p
          onClick={() => onOpen(product)}
          className="text-sm font-medium line-clamp-2 cursor-pointer"
        >
          {product.title}
        </p>
        <p className="text-purple-700 font-bold">${product.price}</p>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-purple-600 text-white text-sm rounded-full py-1.5 hover:bg-purple-700"
          >
            Add to cart
          </button>
          <button
            onClick={() => toggleLike(product)}
            className={`text-xl px-2 ${isLiked ? 'text-purple-600' : 'text-gray-300'}`}
            aria-label="Toggle like"
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  )
}
