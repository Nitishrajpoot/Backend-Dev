// fileOps.js
const fs = require("fs");

// Read file
fs.readFile("input.txt", "utf-8", (err, data) => {
  if (err) return console.error(err);

  // Count words
  const wordCount = data.trim().split(/\s+/).length;

  // Write to new file
  fs.writeFile("output.txt", `Word Count: ${wordCount}`, (err) => {
    if (err) return console.error(err);
    console.log("Word count written to output.txt");
  });
});