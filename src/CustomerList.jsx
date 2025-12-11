import React from 'react';

const CustomerList = ({ customers }) => {
  return (
    <section>
      <h2>Vásárlók</h2>
      <ul>
        {customers.map((customer) => (
          <li key={customer.id}>{customer.name}</li>
        ))}
      </ul>
    </section>
  );
};

export default CustomerList;
