import type { ExamplePair, Solution } from "../types.js";
import { readInput, splitLines, splitParagraphs } from "../utilities.js";

const examples1File = await readInput(
  new URL("./examples-1.txt", import.meta.url),
);
const examples2File = await readInput(
  new URL("./examples-2.txt", import.meta.url),
);
const examples5File = await readInput(
  new URL("./examples-5.txt", import.meta.url),
);
const examples30File = await readInput(
  new URL("./examples-30.txt", import.meta.url),
);

const examples: ExamplePair[] = [];
splitParagraphs(examples1File).forEach((example) =>
  examples.push({ input: example, result: 1 }),
);
splitParagraphs(examples2File).forEach((example) =>
  examples.push({ input: example, result: 2 }),
);
splitParagraphs(examples5File).forEach((example) =>
  examples.push({ input: example, result: 5 }),
);
splitParagraphs(examples30File).forEach((example) =>
  examples.push({ input: example, result: 30 }),
);

type Forest = boolean[][];

const part1: Solution = (input: string): number => {
  const forest: Forest = parseMap(input);
  return findSquares(forest);
};

const parseMap = (input: string): Forest => {
  const map: Forest = [];
  const lines = splitLines(input);
  lines.forEach((line) => {
    const mapLine: boolean[] = [];
    for (const character of line) {
      mapLine.push(character === "#");
    }
    map.push(mapLine);
  });

  return map;
};

const findSquares = (forest: Forest, rotated: boolean = false) => {
  let squares: number = 0;

  for (let y = 0; y < forest.length; y++) {
    const forestLine = forest[y]!;
    for (let x = 0; x < forestLine.length; x++) {
      if (forestLine[x]) {
        const newSquares: number = rotated
          ? checkTreeWithRotation(x, y, forest)
          : checkTree(x, y, forest);
        squares += newSquares;
      }
    }
  }

  return squares;
};

const safeCheck = (point: Point, forest: Forest): boolean => {
  const line = forest[point.y];
  if (line === undefined) return false;
  return line[point.x] === true;
};

const checkTree = (x: number, y: number, forest: Forest): number => {
  const treesOnYLevel: number[] = [];
  for (let i = x + 1; i < forest[y]!.length; i++) {
    if (safeCheck({ x: i, y }, forest)) {
      treesOnYLevel.push(i);
    }
  }

  let squares: number = 0;
  treesOnYLevel.forEach((x2) => {
    const diff = x2 - x;
    const y2 = y + diff;
    if (y2 >= forest.length) {
      return;
    }

    const third: Point = { x, y: y2 };
    const fourth: Point = { x: x2, y: y2 };
    const isSquare = safeCheck(third, forest) && safeCheck(fourth, forest);
    if (isSquare) {
      squares++;
    }
  });

  return squares;
};

examples.forEach((example) => {
  console.log(`Expected: ${example.result}, actual: ${part1(example.input)}`);
});

const input = await readInput(new URL("./input.txt", import.meta.url));
console.log(`Part 1 solution: ${part1(input)}`);

type Point = { x: number; y: number };

const checkTreeWithRotation = (
  x: number,
  y: number,
  forest: Forest,
): number => {
  const potentialCorners: Point[] = [];
  for (let y2 = y; y2 <= Math.min(y + x, forest.length - 1); y2++) {
    for (let x2 = x + 1; x2 < forest[y2]!.length; x2++) {
      if (safeCheck({ x: x2, y: y2 }, forest)) {
        potentialCorners.push({ x: x2, y: y2 });
      }
    }
  }

  let squares = 0;
  potentialCorners.forEach((corner) => {
    const xDiff = corner.x - x;
    const yDiff = corner.y - y;
    const third: Point = { x: corner.x - yDiff, y: corner.y + xDiff };
    const fourth: Point = { x: x - yDiff, y: y + xDiff };

    if (safeCheck(third, forest) && safeCheck(fourth, forest)) {
      squares++;
    }
  });

  return squares;
};

const part2: Solution = (input: string): number => {
  const forest: Forest = parseMap(input);
  return findSquares(forest, true);
};

const part2Example: ExamplePair = {
  input: `#######
#######
#######
#######
#######
#######
#######`,
  result: 196,
};

console.log(
  `Part 2 example expected: ${part2Example.result}, actual ${part2(part2Example.input)}`,
);

console.log(`Part 2 solution: ${part2(input)}`);
