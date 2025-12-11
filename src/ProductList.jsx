import React from 'react';

const ProductList = ({ products }) => {
  return (
    <section>
      <h2>Termékek</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProductList;
