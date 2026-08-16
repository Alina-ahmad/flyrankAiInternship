import { useCartStore } from '../store/cartStore'

export default function CartDrawer({ onClose }) {
  const items = useCartStore((s) => s.items)
  const removeFromCart = useCartStore((s) => s.removeFromCart)
  const changeQty = useCartStore((s) => s.changeQty)
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0)

  return (
    <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-lg">Your Cart</h2>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {items.length === 0 && (
            <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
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
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => changeQty(item.id, -1)}
                    className="w-6 h-6 border rounded-full text-sm"
                  >
                    -
                  </button>
                  <span className="text-sm">{item.qty}</span>
                  <button
                    onClick={() => changeQty(item.id, 1)}
                    className="w-6 h-6 border rounded-full text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-gray-400 hover:text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between font-bold mb-3">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-purple-600 text-white rounded-full py-2 hover:bg-purple-700">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
