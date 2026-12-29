import { writeFileSync } from 'node:fs';
const line = 'The cat is right: the sofa was never yours, you were only ever its warm, well-trained cushion.';
writeFileSync('output.txt', line + '\n');
console.log(line);
