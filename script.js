// Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

const fs = require('node:fs');

fs.writeFile("World.txt","Hello World!",function(err){
    if(err) console.error(err);
    else console.log("done")
 })

 fs.appendFile("World.txt"," \n First node.js program \n chasing dreams",function(err){
    if(err) console.error(err);
    else console.log("done")
 })

//  fs.rename("World.txt","Hello World!.txt",function(err){
//     if(err) console.error(err)
//         else console.log("done")
//  })

 fs.copyFile("Hello World!","./copy/copy.txt",function(err){
   if(err) console.error(err.message)
        else console.log("done")
 })

 fs.unlink("Hello World!",function(err){
    if(err) console.error(err.message)
        else console.log("done")
 })

 fs.rm("./copy",{recursive:true},function(err){
    if(err) console.error(err.message)
        else console.log("done")
 })