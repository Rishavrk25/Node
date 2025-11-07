import express from 'express';
import userRouter from './routes/userRouter.js';
import {hostRouter} from './routes/hostRouter.js';
import path from 'path';
import rootDir from './utils/pathUtil.js';
import { registeredHomes } from './routes/hostRouter.js';

const app = express();

// ejs setup
app.set('view engine','ejs');
app.set('views','views');

app.use(express.urlencoded());

app.use(userRouter);
app.use('/host',hostRouter);


// Serve static files from 'public' folder
app.use(express.static(path.join(rootDir, 'public')));



app.use((req,res,next)=>{
  res.render('404',{pageTitle:'error page',path:'404'});
})


const PORT = 3000;
app.listen(PORT, () =>{
  console.log(`Server is listening on port ${PORT}`);
})