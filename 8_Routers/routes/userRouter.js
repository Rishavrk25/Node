import express from 'express';
import path from 'path';
import rootDir from '../utils/pathUtil.js';

const userRouter = express.Router();

userRouter.get("/",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','home.html'));
})

export default userRouter;