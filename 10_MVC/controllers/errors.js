const notFound = (req,res,next)=>{
  res.render('404',{pageTitle:'error page',path:'404'});
}
export {notFound};