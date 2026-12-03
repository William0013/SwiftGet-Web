const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.all('*', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: 'https://jsonplaceholder.typicode.com' + req.url,
      data: req.body,
      headers: req.headers
    });
    res.status(response.status).send(response.data);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.listen(PORT, () => console.log('Proxy server running'));
