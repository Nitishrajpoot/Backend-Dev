const fs = require('fs');

// Read the input file
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }

    // Count words
    const words = data.trim().split(/\s+/);
    const wordCount = data.trim() === "" ? 0 : words.length;

    // Write the word count to output file
    fs.writeFile('output.txt', `Word Count: ${wordCount}`, (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
        console.log('Word count written to output.txt');
    });
});
