import zlib from 'zlib';
import fs from 'fs';
const readstream = fs.createReadStream("output.txt.gz");
const writestream = fs.createWriteStream("output1.txt");
const gunzip = zlib.createGunzip();
readstream.pipe(gunzip).pipe(writestream);