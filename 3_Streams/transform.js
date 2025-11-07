import {Transform} from 'stream';

// Create a transform stream
const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    // Convert incoming chunk to uppercase
    const upperChunk = chunk.toString().toUpperCase();

    // Push transformed data
    this.push(upperChunk);

    // Signal completion
    callback();
  }
});

// Use it: take input from user, transform, and show output
process.stdin.pipe(upperCaseTransform).pipe(process.stdout);
