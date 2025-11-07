import { EventEmitter } from "events";
import fs from "fs";

const percentage = new EventEmitter();
const data = {};
percentage.on("calculate", (name, math, phy, chem, evs, pel) => {
  let sum = math + phy + chem + evs + pel;
  let p = (sum / 500) * 100;
  console.log(`${name} got ${p} percentage.`);

  const data = `${name} got ${p} percentage.`;
  fs.appendFile("result.txt", data + '\n', (err) => {
    if (err) throw err;
    console.log(`Result published ${name}`);
  });
});

percentage.emit("calculate", "Rohan", 43, 43, 76, 65, 65);
percentage.emit("calculate", "Mohab", 43, 80, 90, 65, 65);
percentage.emit("calculate", "Sohan", 43, 99, 76, 87, 65);
