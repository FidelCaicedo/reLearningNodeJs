const fs = require("node:fs/promises");

async function openFile(fileName) {
  try {
    const filedata = await fs.readFile(fileName, { encoding: "utf8" });
    console.log(filedata);
  } catch (err) {
    console.log(err);
  }
}

async function writeFile(fileName) {
  try {
    const filedata = await fs.writeFile(
      fileName,
      "\nAfter all this years, it's time to program again my dear Friend Fidel!",
      { flag: "a+" }
    );
    console.log("Frase correctamente añadida al archivo");
  } catch (err) {
    console.log(err);
  }
}

//openFile("ejemplo.txt");
writeFile("ejemplo.txt");
