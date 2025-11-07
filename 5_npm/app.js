import http from 'http';
const server = http.createServer();

const PORT = 3000;
server.listen( PORT, ()=>{
  console.log(`server listening on port ${PORT}`);
})