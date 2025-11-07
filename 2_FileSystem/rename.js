import fs from 'fs';
fs.rename('text.txt', 'newtext.txt',(err)=>{
  if(err) throw err;
  console.log("Renamed successfull");
});