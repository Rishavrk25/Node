import fs from 'fs';
const readstream = fs.createReadStream("file.txt");
const writestream = fs.createWriteStream("file1.txt");

// readstream.pipe(writestream);

readstream.unpipe(writestream);