const a = [1, 2, 3, 1]
const b = new Set([1, 2])

console.log(a.filter(x => !b.has(x)))
