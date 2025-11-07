import http, { createServer } from 'http';
import { requestHandler } from './handler.js';

const server = http.createServer(requestHandler);

const PORT = 3000;
server.listen( PORT, ()=>{
  console.log(`server listening on port ${PORT}`);
})