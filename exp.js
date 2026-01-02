// express js is a npm package 
// express js manages everything from reciving the request and giving the response 

import express from 'express'

const app = express()

// route and request handler are a middleware
// middleware is applied before routes and after request is processed by server 

// Middleware example 

// Encoded blob 
app.use(express.json()); // this will help to read data to server side which will be sent in json format at postman
app.use(express.urlencoded({extended:true}));  // this will help to read data to server side which will be sent in url format at postman

app.use(function(req,res,next){
    console.log('Middleware is running ')
    next();
})

app.use(function(req,res,next){
    console.log('Middleware is running for profile ')
    next();
})

app.get('/', (req, res) => {
  res.send('Hello World , nice day with learning express.js')
})

app.get('/profile', function(req, res){
  res.send('complete react and node js till june 15 and also make one project on my own ')
})

app.get('/about',function(req,res,next){
    return next(new Error("Something went wrong "))
})

app.use((err, req , res , next) => {
    console.error(err.stack)
    res.status(500).send('something broke! dont know what')
})
app.listen(3000)