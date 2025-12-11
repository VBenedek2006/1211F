import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cart from './components/Cart';
import CustomerList from './components/CustomerList';
import ProductList from './components/ProductList';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE = 'http://localhost:3306/cartdb'; 

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [cartRes, customerRes, productRes] = await Promise.all([
          axios.get(`${API_BASE}/cart`),
          axios.get(`${API_BASE}/customers`),
          axios.get(`${API_BASE}/products`),
        ]);
        setCartItems(cartRes.data);
        setCustomers(customerRes.data);
        setProducts(productRes.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Kosár</h1>
      <Cart cartItems={cartItems} />
      <CustomerList customers={customers} />
      <ProductList products={products} />
    </div>
  );
};

export default App;
