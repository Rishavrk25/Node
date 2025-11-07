import fs, { read } from 'fs'

const readstream = fs.createReadStream('file.txt',{encoding:'utf-8', start:0,end:10});

readstream.on('data',(chunk) =>{
    console.log("Reading data: "+chunk);
});

readstream.on('error',(err) =>{
    console.log("Error: "+err);
});

readstream.on('end',() =>{
    console.log("End of file");
});

