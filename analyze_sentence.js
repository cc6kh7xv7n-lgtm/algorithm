const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Enter a sentence ending with a point:\n', (input) => {
  let length = 0;
  let words = 0;
  let vowels = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    length += 1;
    if (ch === '.') {
      break;
    }
    if (ch === ' ') {
      words += 1;
    } else if ('aeiouAEIOU'.includes(ch)) {
      vowels += 1;
    }
  }

  if (length > 1) {
    words = words + 1;
  } else {
    words = 0;
  }

  console.log('Length:', length);
  console.log('Words:', words);
  console.log('Vowels:', vowels);
  rl.close();
});
