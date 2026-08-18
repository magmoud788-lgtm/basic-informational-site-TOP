const http = require('node:http');
const fs = require('node:fs');

  const displayinghtml = http.createServer((req, res) => {
  if(req.url === '/') {
    fs.readFile('index.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.end(data)
      }
    })
  } else if(req.url === '/contac-me') {
    fs.readFile('contac-me.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.end(data)
      }
    })
  }
  else if(req.url === '/about') {
    fs.readFile('about.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.end(data)
      }
    })
  } else {
    fs.readFile('404.html', 'utf8', (err, data) => {
      if(err) {
        console.log(err)
      } else {
        res.end(data);
      }
    })
  }
  
 }).listen(7777);