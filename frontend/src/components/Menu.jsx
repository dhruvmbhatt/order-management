import React from 'react';

export default function Menu({ items = [], onAdd }) {
  return (
    <div className="menu">
      <h2>Menu</h2>
      {items.map(it => (
        <div key={it.id} className="menu-item">
          <img src={it.image} alt={it.name} />
          <div>
            <h3>{it.name} - ${it.price.toFixed(2)}</h3>
            <p>{it.description}</p>
            <button onClick={() => onAdd(it)}>Add</button>
          </div>
        </div>
      ))}
    </div>
  );
}
