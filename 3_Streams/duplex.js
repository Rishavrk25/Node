import {Duplex} from 'stream';

// Create a simple duplex stream
const myDuplex = new Duplex({
  // This is what happens when someone reads from the stream
  read(size) {
    this.push('Hello from Read side!\n'); // send data out
    this.push(null); // no more data
  },

  // This is what happens when someone writes to the stream
  write(chunk, encoding, callback) {
    console.log('Writing:', chunk.toString()); // print what was written
    callback(); // signal that writing is done
  }
});

// Write some data to it
myDuplex.write('Hello from Write side!\n');

// Read data from it
myDuplex.on('data', (chunk) => {
  console.log('Read:', chunk.toString());
});
