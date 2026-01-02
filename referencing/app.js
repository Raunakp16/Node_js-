const express = require('express');
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/posts");

app.get("/",function(req,res){
 res.send("hello")
});

app.get("/create",  async function(req,res){
    let user = await userModel.create({
        username:"Raunak",
        age:25,
        email:"raunakpardesi@gmail.com"

    });
    res.send(user);
})

app.get("/post/create", async function (req,res){
    let post = await postModel.create({
        postdata:" Hello you",
        user:"686829b2322ac626ee8f71c5"
    })

    let user = await userModel.findOne({_id:"686829b2322ac626ee8f71c5"});
    user.posts.push(post._id);
    await user.save();
    res.send({post,user});
})
app.listen(3000,()=>{
    console.log("Server is running ")
})