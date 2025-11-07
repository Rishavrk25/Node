import { add } from './math-module.js'; // ES6 syntax
// var {add} = require('./math.js'); // CommonJS syntax
var a = 40;
var b = 40;
// var c = a + b;
var c = add(a, b);
console.log(c);