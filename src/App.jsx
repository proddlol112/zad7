import { useEffect, useState } from "react"
import ProductsList from "./components/ProductsList"
import SearchBar from "./components/SearchBar"
import CategoryFilter from "./components/CategoryFilter"

function App() {

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [sort, setSort] = useState("")
  const [limit, setLimit] = useState(10)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)

      const res = await fetch("https://dummyjson.com/products?limit=100")
      const data = await res.json()

      setProducts(data.products)

    } catch {
      setError("Error loading products")
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    const res = await fetch("https://dummyjson.com/products/categories")
    const data = await res.json()
    setCategories(data)
  }

  let filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (category !== "") {
    filtered = filtered.filter(p => p.category === category)
  }

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price)
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price)
  }

  filtered = filtered.slice(0, limit)

  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>{error}</h1>

  return (
    <div className="container">

      <h1>Product Store</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter categories={categories} setCategory={setCategory} />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Price low to high</option>
        <option value="high">Price high to low</option>
      </select>

      <select onChange={(e) => setLimit(Number(e.target.value))}>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
      </select>

      <ProductsList products={filtered} />

    </div>
  )
}

export default App