import express from 'express';
import path from 'path';
import rootDir from '../utils/pathUtil.js';
import { registeredHomes } from './hostRouter.js';

const userRouter = express.Router();

userRouter.get("/",(req,res,next)=>{
  console.log(registeredHomes);
  res.render('home',{registeredHomes:registeredHomes, pageTitle:'airbnb home',path:'/'});
})
userRouter.get('/about', (req, res) => {
  console.log(req.path);
  res.render('about', {
    path: req.path, pageTitle:'about page',
  });
});


export default userRouter;