var http = require('http');
http.createServer(function (req, res) {
  res.write('Hello World from jeevith Doddalingegowda rama 64.225.29.60');
  res.end();
}).listen(3000, function(){
 console.log("Server running at port 3000");
});
