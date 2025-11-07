import express from 'express';
import path from 'path';
import rootDir from '../utils/pathUtil.js';

const hostRouter = express.Router();

hostRouter.get("/add-home",(req,res,next)=>{
  res.render('addHome',{pageTitle: 'add home',path:'addhome'});
})

const registeredHomes=[];
hostRouter.post("/add-home",(req,res,next)=>{
  console.log(req.body);
  registeredHomes.push(
    {
      houseName:req.body.houseName,
      price:req.body.price,
      location:req.body.location,
      rating:req.body.rating,
      photo:req.body.photo,
    });
  res.render('homeAdded',{pageTitle:'registered page',path:'/homeAdded'})
})

export  {hostRouter,registeredHomes};