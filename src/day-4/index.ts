import type { Solution } from "../types.js";
import { readInput, splitLines } from "../utilities.js";

type Colour = "r" | "o" | "y" | "g" | "b" | "v" | "?";

const part1: Solution = (input: string): number => {
  const barcodes = splitLines(input);

  let total = 0;
  for (const barcode of barcodes) {
    total += instructionLength(toList(barcode));
  }

  return total;
};

const instructionLength = (barcode: Colour[]): number => {
  let instructionLength = 0;
  while (!isSolvedAtLength(barcode, ++instructionLength)) {}

  return instructionLength;
};

const isSolvedAtLength = (barcode: Colour[], length: number): boolean => {
  const instruction: Colour[] = [];
  for (let i = 0; i < barcode.length; i++) {
    const colour = barcode[i]!;
    if (colour === "?") continue;

    const instructionIndex = i % length;
    if (instruction[instructionIndex] === colour) continue;
    if (instruction[instructionIndex] === undefined) {
      instruction[instructionIndex] = colour;
      continue;
    }

    return false;
  }

  return true;
};

const toList = (barcode: string): Colour[] => {
  const list: Colour[] = [];
  for (const character of barcode) {
    list.push(character as Colour);
  }

  return list;
};

const example = await readInput(new URL("./example.txt", import.meta.url));
console.log(`Example part 1: ${part1(example)}`);

const input = await readInput(new URL("./input.txt", import.meta.url));
console.log(`Solution part 1: ${part1(input)}`);

const part2: Solution = (input: string): number => {
  const barcode = splitLines(input).join("");

  return instructionLength(toList(barcode));
};

const exampleP2 = await readInput(
  new URL("./example-part2.txt", import.meta.url),
);
console.log(`Example part 2: ${part2(exampleP2)}`);

console.log(`Solution part 2: ${part2(input)}`);
