const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
app.use(cookieParser());
const jwt = require('jsonwebtoken');

app.get("/", function (req , res){
  let token =  jwt.sign({email:"raunakpardesi16@gmail.com"}, "secret");
  res.cookie("token",token)
  console.log(token);
  res.send("done")
})

app.get("/read",function (req,res){
    let data = jwt.verify(req.cookies.token, "secret");
    console.log(data);
    res.send("This is read  page")
})

const bcrypt = require('bcrypt')

// app.get("/",function (req,res){
//     res.cookie("name","Raunak");
//     res.send("done")
// })

// app.get("/read",function(req , res){
//     console.log(req.cookies);
//     res.send("read page")
// })


// app.get("/", function (req,res){
//  bcrypt.compare("Raunak@01", "$2b$10$slmarp41s1jPQeMFK/v.T.itGk4vtESQibPX/nf1JcYAMQ.sGg49e", function(err, result) {
//     // result == true
//     console.log(result)
// });
// });

app.listen(3000,() => {
    console.log("Server is running on port 3000")
});