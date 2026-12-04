import * as fs from "node:fs/promises";

export const splitLines = (input: string) => input.split("\n").map(line => line.trim());
export const splitParagraphs = (input: string) => input.split("\n\n")

export const readInput = async (fileUrl: URL): Promise<string> => {
    return (await fs.readFile(fileUrl, "utf8")).trim();
};
