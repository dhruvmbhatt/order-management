const express = require('express');
const router = express.Router();
const { getOrder, advanceStatus } = require('../store');

router.get('/:id/events', (req, res) => {
  const id = req.params.id;
  const o = getOrder(id);
  if (!o) {
    res.status(404).end();
    return;
  }

  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive'
  });
  res.flushHeaders();

  const send = (data) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  send({ id: o.id, status: o.status });

  const interval = setInterval(() => {
    const updated = advanceStatus(id);
    if (updated) {
      send({ id: updated.id, status: updated.status });
      if (updated.status === 'Delivered') {
        clearInterval(interval);
        setTimeout(() => res.end(), 500);
      }
    } else {
      clearInterval(interval);
      res.end();
    }
  }, 5000);

  req.on('close', () => clearInterval(interval));
});

module.exports = router;
