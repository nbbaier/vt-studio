/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require("node:fs");
const path = require("node:path");
const { marked } = require("marked");

function build_dialect(dialectName) {
  const dialectFolder = path.join(__dirname, "src", "drivers", dialectName);
  const functionFolder = path.join(dialectFolder, "functions");
  const functionFiles = fs.readdirSync(functionFolder);

  const functions = {};

  for (const functionFile of functionFiles) {
    const mdContent = fs
      .readFileSync(path.join(functionFolder, functionFile))
      .toString();

    const mdContentLines = mdContent.split("\n");

    functions[path.parse(functionFile).name] = {
      syntax: mdContentLines[0],
      description: marked.parse(mdContentLines.slice(2).join("\n"), {
        gfm: true,
      }),
    };
  }

  fs.writeFileSync(
    path.join(dialectFolder, "function-tooltip.json"),
    JSON.stringify(functions, undefined, 2),
  );
}

build_dialect("sqlite");
