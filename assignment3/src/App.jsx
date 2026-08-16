import { useState } from 'react'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import LikedDrawer from './components/LikedDrawer'

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [likedOpen, setLikedOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header
        onOpenCart={() => setCartOpen(true)}
        onOpenLiked={() => setLikedOpen(true)}
      />

      <ProductGrid onOpenProduct={setSelectedProduct} />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
      {likedOpen && <LikedDrawer onClose={() => setLikedOpen(false)} />}
    </div>
  )
}

export default App
