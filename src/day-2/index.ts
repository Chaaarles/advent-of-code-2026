import type { Solution } from "../types.js";
import { readInput } from "../utilities.js";

const part1Examples: { input: string; result: number }[] = [
  { input: "obbvb", result: 16 },
  { input: "roygbv", result: 11 },
  { input: "vbgyor", result: 30 },
  { input: "vvvvvv", result: 35 },
];

const part1: Solution = (input: string): number => {
  const distanceMap: DistanceMap = calculateDistanceMap();

  let current: Waypoint = "r";
  let distance: number = 0;
  for (const character of input) {
    const target: Waypoint = character as Waypoint;
    distance += distanceMap.get(current)!.get(target)!;
    current = target;
  }

  return distance;
};

type Waypoint = "r" | "o" | "y" | "g" | "b" | "v";
const waypoinSequence: Waypoint[] = ["r", "o", "y", "g", "b", "v"];
type DistanceMap = Map<Waypoint, Map<Waypoint, number>>;
const calculateDistanceMap = (): DistanceMap => {
  const distanceMap: DistanceMap = new Map();

  for (let i = 0; i < waypoinSequence.length; i++) {
    const current = waypoinSequence[i]!;
    distanceMap.set(current, new Map());
    for (let j = 0; j < waypoinSequence.length; j++) {
      const target = waypoinSequence[j]!;
      const jToI = j - i;
      const distance = (6 + jToI) % 6 || 6;
      distanceMap.get(current)?.set(target, distance);
    }
  }

  return distanceMap;
};

part1Examples.forEach(({ input, result: expected }) => {
  const actual = part1(input);

  console.log(
    `Example input: ${input}, expected: ${expected}, actual: ${actual}`,
  );
});

const input = await readInput(new URL("./input.txt", import.meta.url));
const part1Result = part1(input);
console.log({ part1Result });

const part2: Solution = (input: string): number => {
  const rearrangedInput = rearrangeInput(input);
  console.log({ rearrangedInput });
  return part1(rearrangedInput);
};

const rearrangeInput = (input: string): string => {
  const counts = new Map<Waypoint, number>([
    ["r", 0],
    ["o", 0],
    ["y", 0],
    ["g", 0],
    ["b", 0],
    ["v", 0],
  ]);

  for (const character of input) {
    const waypoint = character as Waypoint;
    counts.set(waypoint, counts.get(waypoint)! + 1);
  }

  const newSequence: Waypoint[] = [];
  const waypointsOrder: Waypoint[] = ["r", "v", "b", "g", "y", "o"]
  for (const waypoint of waypointsOrder) {
    let count = counts.get(waypoint)!;
    while (count > 0) {
      newSequence.push(waypoint);
      count--;
    }
  }

  return newSequence.join("");
};

const part2Examples: { input: string; result: number }[] = [
  { input: "rybryb", result: 32 },
  { input: "vrvbvg", result: 33 },
  { input: "groovyyoyo", result: 55 },
  { input: "roygbvroygbvroygbv", result: 103 },
];

part2Examples.forEach(({ input, result: expected }) => {
  const actual = part2(input);

  console.log(
    `Example input: ${input}, expected: ${expected}, actual: ${actual}`,
  );
});


const part2Result = part2(input);
console.log({ part2Result });
