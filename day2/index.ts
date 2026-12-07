import fs from "fs";
const input = fs.readFileSync("data.txt").toString().trim();
const input_arr = input.split('');

const repeatable = "roygbv";
let total_path_str = "";
for (let i = 0; i < input.length; i++) {
	total_path_str += repeatable;
}
const total_path = total_path_str.split('');

let cursor_position_total_path = 0;
let cursor_position_input = 0;
let prev_position = 0;
const hits_distances: number[] = [];

while (cursor_position_total_path < total_path.length) {
	if (total_path[cursor_position_total_path] === input_arr[cursor_position_input]) {
		hits_distances.push(cursor_position_total_path - prev_position);
		prev_position = cursor_position_total_path;
		cursor_position_input++;
	}

	cursor_position_total_path++;
}

let result1 = 0;
for (let i = 0; i < hits_distances.length; i++) {
	result1 += hits_distances[i] || 0;
}

console.log(result1);
