const http = require('http');

 const server = http.createServer(function(req,res){
res.end("hello world")
})

server.listen(3000);

// to install any package of any particular version  write command : npm i packagename@version(3.0.5)

//  "npm i "packagename" --save-dev "  this command is used to install packages which will only require in development stage 
// and will be of no use once the application is deployed . 