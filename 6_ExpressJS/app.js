// Local module
import {userRequestHandler} from './user.js';
// Third-party module
import express from 'express';

const app = express();

// Using the local module as middleware
app.get("/",(req,res,next)=>{
  console.log("came in first middleware",req.url,req.method);
  // res.send("<h1>Hello from first middleware</h1>");
  next();
});

app.post("/submit-details",(req,res,next)=>{
  console.log("came in submit-details middleware",req.url,req.method);
  res.send("<h1>Hello from ExpressJS</h1>");
});

app.use("/",(req,res,next)=>{
  console.log("came in second middleware",req.url,req.method);
  res.send("<h1>Hello from second middleware</h1>");
  // next();
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});