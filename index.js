const express = require('express');

const app = express();
const PORT = 3000;

const number = 11;

app.get('/', (req, res) => {
  res.send(String(number));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
