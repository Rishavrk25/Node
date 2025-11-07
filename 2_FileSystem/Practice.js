// import fs from 'fs'
// const data = {
//   name: "Manoj",
//   marks: 89
// }
// const data1 = JSON.stringify(data,null,2);
// fs.writeFile('test.json',data1,(err)=>{
//   if(err) throw err;
//   console.log("written successfully");
// })

// fs.readFile('test.json','utf-8',(err,data)=>{
//   if(err) throw err;
//   console.log(data);
//   console.log(JSON.parse(data));
// })

// fs.appendFile('data.txt','Hello there','utf-8',(err)=>{
//   if(err) throw err;
//   console.log("Appended successfully");
// })

// try {
//   fs.renameSync('data.txt','newdata.txt');
// } catch (error) {
//   console.log(error);
// }


// import fs, { read } from 'fs';
// const writestream = fs.createWriteStream('newdata.txt');
// writestream.write('Hello Rishav');
// writestream.end();
// writestream.on("finish",()=>{
//   console.log("Write completed");
// })
// writestream.on("error",(err)=>{
//   console.log(err);
// })


// const readstream = fs.createReadStream('newdata.txt','utf-8');
// readstream.on('data',(chunk)=>{
//     console.log(chunk);
// })
// readstream.on('error',(err)=>{
//     console.log(err);
// })  
// readstream.on('end',()=>{
//     console.log("End of file");
//   })



import {Transform} from 'stream';
import fs from 'fs';
const writestream = fs.createWriteStream('output.txt');
const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback){
    callback(null,chunk.toString().toUpperCase());
  }
})
process.stdin.pipe(upperCaseTransform).pipe(writestream);  



