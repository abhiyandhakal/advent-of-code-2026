import fs from "fs";
const input = fs.readFileSync("data.txt").toString().trim();
const input_arr = input.split("");

const repeatable = "roygbv";
let total_path_str = "";
for (let i = 0; i <= input.length; i++) {
	total_path_str += repeatable;
}
const total_path = total_path_str.split("");

function part1(input_arr: string[], total_path: string[]) {
	let cursor_position_total_path = 0;
	let cursor_position_input = 0;
	let prev_position = 0;
	const hits_distances: number[] = [];

	while (cursor_position_input < input_arr.length &&
		cursor_position_total_path < total_path.length) {
		if (total_path[cursor_position_total_path] === input_arr[cursor_position_input] && cursor_position_total_path !== prev_position) {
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

	return result1;
}

function part2() {
	return part1(rearrange_input(input_arr), total_path);
}

function rearrange_input(input: string[]): string[] {
	const freq: Record<string, number> = {};

	for (let i = 0; i < repeatable.length; i++) {
		const color = repeatable[i]!;
		freq[color] = 0;

		for (let j = 0; j < input.length; j++) {
			if (color === input[j]) {
				freq[color]++;
			}
		}
	}

	const pattern_twice = (repeatable + repeatable).split("");
	const diff_tree: Record<string, [string, number][]> = {};

	for (let i = 0; i < pattern_twice.length; i++) {
		const worked_ones: string[] = [];
		for (let j = i + 1; j < pattern_twice.length; j++) {
			if (worked_ones.includes(pattern_twice[j]!)) break;
			worked_ones.push(pattern_twice[j]!);

			const current = pattern_twice[i]!;
			const next = pattern_twice[j]!;

			if (diff_tree[current]) diff_tree[current].push([next, j - i]);
			else diff_tree[current] = [[next, j - i]];
		}
	}

	// initial setup
	const myarr: string[] = [];
	for (let j = 0; j < repeatable.length; j++) {
		const element = "rvbgyo"[j]!;
		if (element && freq[element]! > 0) {
			myarr[0] = element;
			freq[element]!--;
			break;
		}
	}

	for (let i = 0; i < repeatable.length; i++) {
		let arr = diff_tree[myarr[myarr.length - 1]!]!;
		let biggest = arr[0]!;

		for (const item of arr) {
			if (freq[item[0]] !== 0 && item[1] > biggest[1]) {
				biggest = item;
			}
		}

		while (freq[biggest[0]] != 0) {
			myarr.push(biggest[0]);
			freq[biggest[0]]!--;
		}
	}

	return myarr;
}

const result1 = part1(input_arr, total_path);
const result2 = part2();

console.log(result1, result2);

