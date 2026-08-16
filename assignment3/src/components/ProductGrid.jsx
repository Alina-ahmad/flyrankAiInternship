import { useMemo } from 'react'
import { useProducts } from '../hooks/useProducts'
import { useSearchStore } from '../store/searchStore'
import ProductCard from './ProductCard'

export default function ProductGrid({ onOpenProduct }) {
  const { products, loading, error } = useProducts()
  const query = useSearchStore((s) => s.query)

  const filtered = useMemo(() => {
    if (!query.trim()) return products
    return products.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase())
    )
  }, [products, query])

  if (loading) {
    return <p className="text-center py-10 text-gray-500">Loading products...</p>
  }

  if (error) {
    return <p className="text-center py-10 text-red-500">Error: {error}</p>
  }

  if (filtered.length === 0) {
    return <p className="text-center py-10 text-gray-500">No products found.</p>
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {filtered.map((product) => (
        <ProductCard key={product.id} product={product} onOpen={onOpenProduct} />
      ))}
    </div>
  )
}
