const express = require('express');
const router = express.Router();
const { listMenu } = require('../store');

router.get('/', (req, res) => {
  res.json(listMenu());
});

module.exports = router;
