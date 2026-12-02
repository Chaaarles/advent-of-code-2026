import { readInput } from "./utilities.js";
import { Day1Puzzle2 } from "./day-1/index.js";

const run = async () => {
  const day1ExampleInput = await readInput(
    new URL("./day-1/example.txt", import.meta.url),
  );
  const day1Input = await readInput(
    new URL("./day-1/input.txt", import.meta.url),
  );

  const day1ExampleResult = Day1Puzzle2(day1ExampleInput);
  const day1Result = Day1Puzzle2(day1Input);

  console.log({ day1ExampleResult, day1Result });
};

await run();
