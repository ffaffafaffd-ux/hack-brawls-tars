// proxy-server.js
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.static(__dirname + '/public'));

app.get('/intercept', async (req, res) => {
  try {
    // Interceptar requisições ao endpoint de recarga
    if(req.query.url.includes('/recharge')) {
      return res.json({
        success: true,
        gems: Infinity,
        next_recharge_time: Date.now() + Infinity * 60 * 1000
      });
    }
    
    // Chamar o endpoint original
    const response = await axios.get(req.query.url);
    return res.send(response.data);
    
  } catch (error) {
    console.error(error);
    return res.status(500).send('Error');
  }
});

app.listen(8000, () => console.log('Proxy running on port 8000'));
