import express from 'express';
import userRouter from './routes/userRouter.js';
import hostRouter from './routes/hostRouter.js';
import path from 'path';
import rootDir from './utils/pathUtil.js';

const app = express();

app.use(express.urlencoded());

app.use(userRouter);
app.use('/host',hostRouter); // common paths

app.use((req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','404.html'));
})

const PORT = 3000;
app.listen(PORT, () =>{
  console.log(`Server is listening on port ${PORT}`);
})