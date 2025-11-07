import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const app = express();

const __filename=fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.get('/showform',(req,res)=>{
  res.sendFile(path.join(__dirname,'form.html'));
})

app.post('/submitform',(req,res)=>{
  
})

app.listen(3000,()=>{
  console.log(`server is running on port 3000`);
})
