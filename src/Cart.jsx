import React from 'react';

const Cart = ({ cartItems }) => {
  return (
    <section>
      <h2>Kosár termékei</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.CartItemId}>
            {item.CustomerName} - {item.ProductName} - {item.Quantity}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Cart;
