const express = require('express');
const router = express.Router();
const { createOrder, getOrder, STATUS_FLOW } = require('../store');

router.post('/', (req, res) => {
  const { items, customer } = req.body || {};
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'items required' });
  }
  if (!customer || !customer.name || !customer.address || !customer.phone) {
    return res.status(400).json({ error: 'customer name, address, phone required' });
  }
  const order = createOrder({ items, customer });
  return res.status(201).json(order);
});

router.get('/:id', (req, res) => {
  const o = getOrder(req.params.id);
  if (!o) return res.status(404).json({ error: 'order not found' });
  return res.json(o);
});

router.patch('/:id/status', (req, res) => {
  const o = getOrder(req.params.id);
  if (!o) return res.status(404).json({ error: 'order not found' });
  const { statusIndex } = req.body;
  if (typeof statusIndex === 'number' && statusIndex >= 0 && statusIndex < STATUS_FLOW.length) {
    o.statusIndex = statusIndex;
    o.status = STATUS_FLOW[statusIndex];
    return res.json(o);
  }
  return res.status(400).json({ error: 'invalid statusIndex' });
});

module.exports = router;
