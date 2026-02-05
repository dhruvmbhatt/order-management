import React, { useEffect, useState } from 'react';

export default function OrderStatus({ order }) {
  const [status, setStatus] = useState(order.status);

  useEffect(() => {
    const evt = new EventSource(`/api/orders/${order.id}/events`);
    evt.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.status) setStatus(data.status);
      } catch (err) { }
    };
    evt.onerror = () => evt.close();
    return () => evt.close();
  }, [order.id]);

  return (
    <div className="order-status">
      <h2>Order {order.id}</h2>
      <div>Current status: <strong>{status}</strong></div>
      <h3>Items</h3>
      <ul>
        {order.items.map(it => <li key={it.id}>{it.quantity}× {it.name}</li>)}
      </ul>
    </div>
  );
}
