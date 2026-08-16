import { useEffect, useState } from 'react'

const API_URL = 'https://api.escuelajs.co/api/v1/products'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function fetchProducts() {
      try {
        setLoading(true)
        const res = await fetch(`${API_URL}?offset=0&limit=40`)
        if (!res.ok) throw new Error('Failed to fetch products')
        const data = await res.json()
        // filter out broken/placeholder image entries the API is known to return
        const clean = data.filter(
          (p) => p.images?.length && !p.images[0].includes('placeimg')
        )
        if (!ignore) setProducts(clean)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchProducts()
    return () => {
      ignore = true
    }
  }, [])

  return { products, loading, error }
}
