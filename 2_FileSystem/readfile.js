import fs from 'fs';
// import { json } from 'stream/consumers';

// *** WITH TXT FILE ***

// fs.readFile('text.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.error(err);
//         return;
//     }
//     console.log(data);
// });

// const data = fs.readFileSync('text.txt', 'utf-8');
// console.log(data);


// ** WITH JSON FILE ***

fs.readFile('test.json', { encoding: 'utf-8' , flag:'r'}, (err, data) => {
    if (err) {
        throw err;
    }
    console.log(JSON.parse(data)); // Parse JSON string to JavaScript object
});
console.log("Program Ended");

// const data = fs.readFileSync('test.json', 'utf-8');
// console.log(JSON.parse(data));
// console.log("Program Ended");