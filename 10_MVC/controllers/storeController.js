import Home from "../models/home.js";

const getHome = (req,res,next)=>{
  Home.fetchAll((registeredHomes)=>{
    res.render('store/home-list',{registeredHomes:registeredHomes, pageTitle:'airbnb home',path:req.path});
  });
  
}
const getIndex = (req,res,next)=>{
  Home.fetchAll((registeredHomes)=>{
    res.render('store/index',{
      registeredHomes:registeredHomes, pageTitle:'homes List',
      path:req.path,
    });
  });
  
}

const about = (req, res) => {
  console.log(req.path);
  res.render('store/about', {
    path: req.path, pageTitle:'about page',
  });
}

const getBookings = (req,res) => {
  Home.fetchAll((registeredHomes)=>{
    res.render('store/bookings',{registeredHomes:registeredHomes, pageTitle:'bookings',path:req.path});
  });
}

const getFavourites = (req,res) => {
  Home.fetchAll((registeredHomes)=>{
    res.render('store/favourite-list',{registeredHomes:registeredHomes, pageTitle:'favourite',path:req.path});
  });
}



export {getHome,about,getBookings,getFavourites,getIndex};
