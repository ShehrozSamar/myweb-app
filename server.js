'use strict';
const express = require('express');
// Constants: PORT can be overridden by the environment (e.g. Docker or a
// hosting platform); 9090 remains the default for local runs.
const PORT = process.env.PORT || 9090;
const HOST = '0.0.0.0';
// App
const app = express();
app.get('/', (req, res) => {
  res.send('Hello World');
});
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.listen(PORT, HOST);
console.log(`Running on http://${HOST}:${PORT}`);
