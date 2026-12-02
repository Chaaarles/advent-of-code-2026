import type { Solution } from "../types.js";
import { splitLines } from "../utilities.js";

type IdCountMap = Map<string, number>;

/**
 * Finding the product of the three most common IDs
 * @param input List of IDs
 */
export const Day1Puzzle1: Solution = (input: string): number => {
  const inputIds: string[] = splitLines(input);
  const idCounts: IdCountMap = new Map();

  // Count occurrences of each ID
  inputIds.forEach((id) => {
    const currentCount = idCounts.get(id);
    idCounts.set(id, (currentCount ?? 0) + 1);
  });

  // Find top 3 IDs by count
  const top3: IdCountMap = new Map([
    ["foo", 0],
    ["bar", 0],
    ["baz", 0],
  ]);
  let leastOfTop: { id: string; count: number } = { id: "foo", count: 0 };
  idCounts.forEach((count, id) => {
    if (count < leastOfTop.count) {
      return;
    }

    top3.delete(leastOfTop.id);
    leastOfTop = { id, count };
    top3.forEach((count, id) => {
      if (count < leastOfTop.count) {
        leastOfTop = { id, count };
      }
    });
    top3.set(id, count);
  });

  return top3
    .keys()
    .reduce(
      (previousValue, currentValue) => previousValue * parseInt(currentValue),
      1,
    );
};

export const Day1Puzzle2: Solution = (input: string): number => {
  const inputIds: string[] = splitLines(input);
  const idCounts: IdCountMap = new Map();

  // Count occurrences of each ID
  inputIds.forEach((id) => {
    const currentCount = idCounts.get(id);
    idCounts.set(id, (currentCount ?? 0) + 1);
  });

  // Find least 3 IDs by count
  const least3: IdCountMap = new Map([
    ["foo", Infinity],
    ["bar", Infinity],
    ["baz", Infinity],
  ]);
  let greatestOfLeast: { id: string; count: number } = { id: "foo", count: Infinity };
  idCounts.forEach((count, id) => {
    if (count > greatestOfLeast.count) {
      return;
    }

    least3.delete(greatestOfLeast.id);
    greatestOfLeast = { id, count };
    least3.forEach((count, id) => {
      if (count > greatestOfLeast.count) {
        greatestOfLeast = { id, count };
      }
    });
    least3.set(id, count);
  });

  return least3
    .keys()
    .reduce(
      (previousValue, currentValue) => previousValue * parseInt(currentValue),
      1,
    );
}
