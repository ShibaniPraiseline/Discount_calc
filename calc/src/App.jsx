import React, { useState, useMemo } from 'react';

export default function App() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');

  const parsedPrice = useMemo(() => {
    const v = parseFloat(price);
    return Number.isFinite(v) && v >= 0 ? v : null;
  }, [price]);

  const parsedDiscount = useMemo(() => {
    const v = parseFloat(discount);
    return Number.isFinite(v) && v >= 0 && v <= 100 ? v : null;
  }, [discount]);

  const discountedPrice = useMemo(() => {
    if (parsedPrice === null || parsedDiscount === null) return null;
    const discountValue = (parsedPrice * parsedDiscount) / 100;
    return Math.round((parsedPrice - discountValue) * 100) / 100;
  }, [parsedPrice, parsedDiscount]);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 24 }}>
      <h1>Discount Calculator</h1>
      <p>Enter price and discount % to see final price.</p>

      <label>
        Price:
        <input
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ marginLeft: 8 }}
        />
      </label>

      <br /><br />

      <label>
        Discount %:
        <input
          type="number"
          min="0"
          max="100"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          style={{ marginLeft: 8 }}
        />
      </label>

      <h2>
        Final Price: {discountedPrice === null ? '--' : discountedPrice.toFixed(2)}
      </h2>
    </div>
  );
}
