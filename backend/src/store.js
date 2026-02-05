const { v4: uuidv4 } = require('uuid');

const MENU = [
  {
    id: 'pizza-1',
    name: 'Margherita Pizza',
    description: 'Classic cheese & tomato',
    price: 9.99,
    image: 'https://via.placeholder.com/150?text=Pizza'
  },
  {
    id: 'burger-1',
    name: 'Beef Burger',
    description: 'Grilled patty with lettuce',
    price: 8.49,
    image: 'https://via.placeholder.com/150?text=Burger'
  },
  {
    id: 'salad-1',
    name: 'Green Salad',
    description: 'Mixed greens, vinaigrette',
    price: 6.5,
    image: 'https://via.placeholder.com/150?text=Salad'
  }
];

const STATUS_FLOW = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];

const orders = new Map();

function listMenu() {
  return MENU;
}

function createOrder({ items, customer }) {
  const id = uuidv4();
  const total = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const order = {
    id,
    items,
    total,
    customer,
    statusIndex: 0,
    status: STATUS_FLOW[0],
    createdAt: Date.now()
  };
  orders.set(id, order);
  return order;
}

function getOrder(id) {
  return orders.get(id);
}

function advanceStatus(id) {
  const o = orders.get(id);
  if (!o) return null;
  if (o.statusIndex < STATUS_FLOW.length - 1) {
    o.statusIndex++;
    o.status = STATUS_FLOW[o.statusIndex];
  }
  return o;
}

module.exports = { listMenu, createOrder, getOrder, advanceStatus, STATUS_FLOW };
