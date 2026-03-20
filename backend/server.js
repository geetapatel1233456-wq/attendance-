const express = require('express');
const app = express();
const fs = require('fs');

app.use(express.json());

app.get('/data', (req, res) => {
  let data = JSON.parse(fs.readFileSync('db.json'));
  res.json(data);
});

app.post('/save', (req, res) => {
  fs.writeFileSync('db.json', JSON.stringify(req.body));
  res.send('Saved');
});

app.listen(3000, () => console.log("Server running"));