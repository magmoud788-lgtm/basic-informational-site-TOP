const fs = require('node:fs');
const express = require('express');
const app = express();

    app.get('/', (req, res) => 
    fs.readFile('index.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.send(data)
      } 
    })
    )
  
    app.get('/contac-me', (req, res) => 
    fs.readFile('contac-me.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.send(data)
      }
    })
    );

  app.get('/about', (req, res) => 
  fs.readFile('about.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.send(data)
      }
    }));
   app.get('/404', (req, res) => 
  fs.readFile('404.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.send(data);
      }
    })).listen(7777);