import zlib from 'zlib';
import fs from 'fs';
const readstream = fs.createReadStream("input.txt");
const writestream = fs.createWriteStream("output.txt.gz");
const gzip = zlib.createGzip();
readstream.pipe(gzip).pipe(writestream);