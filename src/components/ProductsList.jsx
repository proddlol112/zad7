import ProductCard from "./ProductCard"

function ProductsList({ products }) {
  return (
    <div className="products">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductsList