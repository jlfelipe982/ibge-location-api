const express = require('express');
const cors = require('cors');
const locaisRoutes = require('./routes/locaisRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/api', locaisRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'API Brasil Explorer online', endpoints: ['/api/locais'] });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
