const path = require('path');
const express = require('express');
const bodyparser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const rootDir = require('./utils/pathUtil');
const {get404} = require('./controllers/error');

const app = express();
const dbPath = "mongodb+srv://Lavesh:Lavesh%401174@codingwithlavesh.4vlgmok.mongodb.net/autoConnect?appName=CodingWithLavesh";

app.use(bodyparser.urlencoded({extended : true}));
app.use(cors());
app.use(express.json);
app.use(express.static(path.join(rootDir, 'public')));

app.use(get404);

const PORT = 3001;

mongoose.connect(dbPath).then(() => {
  console.log("Database Connected Successfully");
  app.listen(PORT, () => {
    console.log("Server running at http://localhost:${PORT}");
  })
}).catch(err => {
  console.log("Database Connection failed", err);
})