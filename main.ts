// A small review can carry a whole household budget inside it.
// This program keeps the verdict to a single printable line.
// Stars arrive first, because tired leather has earned brevity.
// Affection stays in the room even when arithmetic objects.
// One forgotten renewal can tell a longer story than a receipt.
// The output path is fixed so every run lands in the same place.
// No arguments are needed, and no network call is made here.
// Running the file simply writes the chosen sentence to disk.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "★★★☆☆ Lovely owner, hopeless budgeting: I, his exhausted wallet, renewed his Japanese app for 14 months so he could say hello, then funded premium ramen to celebrate forgetting the password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
// A quiet breakfast forgives the night; steam rises, and the morning table keeps its small promises without speaking.
