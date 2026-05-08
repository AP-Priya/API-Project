const express = require('express');
const route=require('./route');
const app = express();
const port = 3000;

app.use(express.json()); //for passing json data/API/applications
app.use('/',route);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});