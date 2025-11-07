import express from 'express';
import fs from 'fs';
import rootDir from '../utils/pathUtil.js';
import path from 'path';
const userRouter = express.Router();

userRouter.get("/",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','home.html'));
});

userRouter.get("/contact-us",(req,res,next) =>{
  res.sendFile(path.join(rootDir,'views','contactUs.html'));
})

userRouter.post("/contact-us",(req,res,next) =>{

  const data = `Post request came with name: ${req.body.name} and email: ${req.body.email}`;
  console.log(data);
  fs.writeFile('data.txt',data,(err)=>{
    if(err) throw err;
    console.log("data written");
  })

  res.sendFile(path.join(rootDir,'views','formSubmitted.html'));
})
export default userRouter;