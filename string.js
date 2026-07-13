const t1 = "   jOhN     doE   smITh   "
const r1 = t1
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .map((word) =>
        word[0].toUpperCase() + word.slice(1)
    )
    .join(' ')
    .padStart(20, 'fdassfas2')

console.log(r1)

const t2 = "JavaScript is awesome"
const r2 = t2
    .split(' ')
    .map(word =>
        word.split('').reverse().join(''))
    .join(' ');
    

console.log(r2)


const a = [1, 2];
const b = [3, 4];

const result = a.concat('fsadf');

console.log(result);

const a22 = [1, 2, 3];
console.log(Math.max(...a22))

// 8
const copy = [...a22];
console.log(copy);

const set = new Set([1, 2, 3]);

console.log(typeof(set));