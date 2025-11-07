import http from "http";
import fs from 'fs';
const server = http.createServer((req, res) => {
  if (req.url == "/login") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h2>Welcome to login page<h2>");
    const logmsg = `User logged in at ${new Date().toLocaleString()}\n`;
    fs.appendFile("log.txt",logmsg,(err)=>{
      if(err) return console.log(err);
      console.log(logmsg);
    });
    res.end();
  } else if (req.url == "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h2>This is home page.</h2>");
    res.end();
  } else if (req.url == "/about") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h2>This is about page.</h2>");
    res.end();
  }
  else if(req.url=='/admin'){
    res.writeHead(200,{'content-type':'text/html'});
    fs.readFile("log.txt","utf-8",(err,data)=>{
      if(err) return console.log(err);
      res.end(`<p>${data}</p>`);
    })
  }
   else {
    res.writeHead(404, { "content-type": "text/html" });
    res.write("<h2> The page does not exists.</h2>");
    res.end();
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on Port : ${PORT}`);
});
