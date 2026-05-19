function CategoryFilter({ categories, setCategory }) {
    return (
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All categories</option>
  
        {categories.map(cat => (
          <option key={cat.slug} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>
    )
  }
  
  export default CategoryFilter