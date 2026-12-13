import type { Solution } from "../types.js";

const example = "[9] [*9] [/2] [1->9] [oct] [bksp]";
const input = "[0->9] [bksp] [1->9] [/2] [oct] [3] [2] [*9] [*5]";

type Operation = (number: number) => number;

const maxDigits = (operation: Operation): Operation => {
  return (number: number): number => {
    const newNumber = operation(number);
    return newNumber >= 10000 ? number : newNumber;
  };
};

const operatorAppend =
  (a: number): Operation =>
  (number: number) =>
    number * 10 + a;

const operatorMultiply =
  (a: number): Operation =>
  (number: number) =>
    number * a;

const operatorDivide =
  (a: number): Operation =>
  (number: number) =>
    Math.floor(number / a);

const operatorAToB =
  (a: number, b: number): Operation =>
  (number: number) =>
    parseInt(number.toString().replaceAll(a.toString(), b.toString()));

const operatorOct: Operation = (number: number): number =>
  parseInt(number.toString(8), 10);

const operatorBksp: Operation = (number: number): number =>
  parseInt(number.toString().slice(0, -1) || "0");

const parseOperations = (input: string): Operation[] => {
  return input.split(" ").map((input): Operation => {
    if (input.includes("bksp")) return maxDigits(operatorBksp);
    if (input.includes("oct")) return maxDigits(operatorOct);
    if (input[1] === "*")
      return maxDigits(operatorMultiply(parseInt(input[2]!)));
    if (input[1] === "/") return maxDigits(operatorDivide(parseInt(input[2]!)));
    if (input[2] === "-")
      return maxDigits(operatorAToB(parseInt(input[1]!), parseInt(input[4]!)));
    return maxDigits(operatorAppend(parseInt(input[1]!)));
  });
};

const part1: Solution = (input) => solution(input, true);
const part2: Solution = (input) => solution(input, false);
const solution = (input: string, depthBounded: boolean): number => {
  const operations = parseOperations(input);

  const numberSet = new Set<number>();
  bfs(operations, numberSet, depthBounded);

  let sum = 0;
  numberSet.forEach((value) => (sum += value));
  return sum;
};

const bfs = (
  operations: Operation[],
  numberSet: Set<number>,
  depthBound: boolean = true,
) => {
  const queue: { value: number; depth: number }[] = [{ value: 0, depth: 0 }];

  while (queue.length > 0) {
    const { value, depth } = queue.shift()!;
    if (depthBound && depth === 3) continue;

    for (const operation of operations) {
      const newValue = operation(value);
      if (numberSet.has(newValue)) continue;

      numberSet.add(newValue);
      queue.push({ value: newValue, depth: depth + 1 });
    }
  }
};

console.log(`Part 1 example: ${part1(example)}`);
console.log(`Part 1 input: ${part1(input)}`);

console.log(`Part 2 example: ${part2(example)}`);
console.log(`Part 2 input: ${part2(input)}`);
