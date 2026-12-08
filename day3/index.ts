import fs from "fs";
const input = fs.readFileSync("data.txt").toString().trim();

const list_of_rows = input.split("\n");
let result1 = 0;

const coordinates: [number, number][] = [];
// set the coordinates
for (let i = 0; i < list_of_rows.length; i++) {
	const row = list_of_rows[i];
	if (!row) break;
	for (let j = 0; j < row.length; j++) {
		const col = row[j];
		if (col === "#") coordinates.push([j, i]);
	}
}

for (let i = 0; i < coordinates.length - 1; i++) {
	const initial = coordinates[i];
	if (!initial) break;

	// list of  distance, horizontal match, vertical match, diagonal match
	let distances: Map<number, [boolean, boolean, boolean]> = new Map();

	// const initial_corr: 

	for (let j = i + 1; j < coordinates.length; j++) {
		const next = coordinates[j];
		if (!next) break;

		// horizontal match
		if (next[0] !== initial[0] && next[1] === initial[1]) {
			distances.set(next[0] - initial[0], [true, false, false]);
		}

		// vertical match
		if (next[1] !== initial[1] && next[0] === initial[0]) {
			const distance = next[1] - initial[1];
			const existing_distance = distances.get(distance);
			if (existing_distance && existing_distance[0]) {
				distances.set(distance, [true, true, existing_distance[2]]);
			}
		}

		// diagonal match
		if (next[0] !== initial[0] && next[1] !== initial[1] && next[0] - initial[0] === next[1] - initial[1]) {
			const distance = next[0] - initial[0];
			const existing_distance = distances.get(distance);
			if (existing_distance && existing_distance[0] && existing_distance[1]) {
				distances.set(distance, [true, true, true]);
			}
		}
	}

	for (const [_, value] of distances) {
		if (!value.includes(false)) {
			result1++;
		}
	}
}

console.log(result1)
