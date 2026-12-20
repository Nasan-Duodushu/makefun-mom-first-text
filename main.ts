// "Soup Logistics" — Mom's first text: caps lock, a status
// indicator misread as a promise, and soup held hostage.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

class FirstText {
  private parts = [
    "HI SWEETIE THIS IS MOM.",
    "THE PHONE SAYS YOU ARE ONLINE",
    "SO WHY IS YOUR SOUP STILL IN MY FRIDGE",
  ];
  render(): string {
    return this.parts.join(" ");
  }
}

const text = new FirstText().render();
if (text.length > 120) throw new Error(`too long: ${text.length}`);
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(out, { recursive: true });
await writeFile(join(out, "entry.txt"), text, "utf8");
console.log(`entry.txt written (${text.length} chars)`);
