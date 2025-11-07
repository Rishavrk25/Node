import fs from "fs";

const writestream = fs.createWriteStream("file.txt");

writestream.write("Hello World\n");
writestream.end();

writestream.on("finish", () => {
  console.log("Write completed");
});

writestream.on("error", (err) => {
  console.error(err);
});
