import React from 'react';

export default function Cart({ items = [], onUpdate }) {
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return (
    <div className="cart">
      <h2>Cart</h2>
      {items.length === 0 && <div>No items</div>}
      {items.map(it => (
        <div key={it.id} className="cart-item">
          <div>{it.name}</div>
          <div>
            <input
              type="number"
              min="0"
              value={it.quantity}
              onChange={(e) => onUpdate(it.id, Number(e.target.value))}
            />
          </div>
          <div>${(it.price * it.quantity).toFixed(2)}</div>
        </div>
      ))}
      <hr />
      <div>Total: ${total.toFixed(2)}</div>
    </div>
  );
}
