import fs from 'fs';

fs.appendFile('text.txt','Rishav Kumar','utf-8',(err)=>{
  if(err) console.log(err);
  else console.log("Appended successfully");
})