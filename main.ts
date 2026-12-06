// One Egg, One Legendary Breakfast.
// This program writes the breakfast photograph to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The dish: one perfectly fried egg, yolk runny, stretched by plain kitchen
// ingredients — crispy toast soldiers, sauteed mushrooms, blistered cherry
// tomatoes, wilted spinach and fresh herbs — shot in warm morning light.
const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "entry.jpg");

mkdirSync("/output", { recursive: true });
copyFileSync(SOURCE, "/output/entry.png");
