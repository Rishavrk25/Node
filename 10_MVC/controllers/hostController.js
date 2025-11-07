import Home from "../models/home.js";


const getAddHome = (req, res, next) => {
  res.render("host/add-home", { pageTitle: "add home", path: "addhome" });
};

const postAddHome = (req,res,next)=>{
  console.log(req.body);
  const {houseName,price,location,rating,photo} = req.body;
  const home = new Home(houseName,price,location,rating,photo);
  home.save();

  res.render('host/home-added',{pageTitle:'registered page',path:'/homeAdded'})
};

const getHostHomes = (req,res,next)=>{
  console.log(req.path);
  Home.fetchAll((registeredHomes)=>{
    res.render('host/host-home-list',{registeredHomes:registeredHomes, pageTitle:'host home list',path:req.path}); 
  });
  
};


export {getAddHome,postAddHome,getHostHomes};
