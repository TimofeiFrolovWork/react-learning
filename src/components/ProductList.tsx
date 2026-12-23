import { ProductCard } from './ProductCard.tsx';
import { useState } from 'react';
import { useProducts } from '../features/products/ProductsContext.tsx';

export function ProductList() {
  const { products, productsDispatch, isLoading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filteredProducts = products.filter((product) => {
    return (
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (!onlyInStock || product.inStock)
    );
  });

  let productListContent;

  function handleAddProduct() {
    productsDispatch({
      type: 'added',
      product: {
        id: Date.now(),
        title: 'New',
        price: 5,
        inStock: true,
        discount: false,
      },
    });
  }

  if (isLoading) {
    productListContent = <p>Loading...</p>;
  } else if (error) {
    productListContent = <p>Error: {error}</p>;
  } else if (products.length === 0) {
    productListContent = <p>No products</p>;
  } else if (filteredProducts.length === 0) {
    productListContent = <p>Nothing found</p>;
  } else {
    productListContent = (
      <ul>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    );
  }

  return (
    <>
      <div className="bttns">
        <button className="add-btn" onClick={handleAddProduct}>
          Add product
        </button>
        <button
          className="add-btn"
          onClick={() => productsDispatch({ type: 'sortedByPrice' })}
        >
          Sort by price
        </button>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title"
        />
        <label>
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
          />
          {'   '}
          Show products only in stock
        </label>
      </div>
      {productListContent}
    </>
  );
}
