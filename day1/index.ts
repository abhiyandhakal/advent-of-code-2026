import fs from "fs";

const file = fs.readFileSync("data.txt").toString();
const list = file.split("\n");
const entries: Record<string, number> = {};

for (let i = 0; i < list.length; i++) {
	const id = list[i]?.toString() || "0";

	if (entries[id]) {
		entries[id] += 1;
	} else {
		entries[id] = 1;
	}
}

const freq_keys: number[] = Object.entries(entries).sort((a, b) => b[1] - a[1]).map(([key, _]) => +key).slice(0, 3);
const freq_product = (freq_keys[0] || 0) * (freq_keys[1] || 0) * (freq_keys[2] || 0);

const least_keys: number[] = Object.entries(entries).sort((a, b) => a[1] - b[1]).map(([key, _]) => +key).filter(x => x !== 0).slice(0, 3);
console.log(least_keys)
const least_product = (least_keys[0] || 0) * (least_keys[1] || 0) * (least_keys[2] || 0);

console.log(freq_product, least_product)

const least: [number, number][] = Object.entries(entries).sort((a, b) => a[1] - b[1]).map(([key, value]) => [+key, value])
console.log(least);

