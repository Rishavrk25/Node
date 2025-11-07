import fs from 'fs';
fs.copyFile('input.txt', 'copiedtext.txt',(err)=>{
  if(err) throw err;
  console.log("File copied successfully");
});