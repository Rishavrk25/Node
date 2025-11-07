import express from 'express';
import storeRouter from './routes/storeRouter.js';
import hostRouter from './routes/hostRouter.js';
import path from 'path';
import rootDir from './utils/pathUtil.js';
import { notFound } from './controllers/errors.js';



const app = express();

// ejs setup
app.set('view engine','ejs');
app.set('views','views');

app.use(express.urlencoded());

app.use(storeRouter);
app.use('/host',hostRouter);


// Serve static files from 'public' folder
app.use(express.static(path.join(rootDir, 'public')));


app.use(notFound);


const PORT = 3000;
app.listen(PORT, () =>{
  console.log(`Server is listening on port ${PORT}`);
})