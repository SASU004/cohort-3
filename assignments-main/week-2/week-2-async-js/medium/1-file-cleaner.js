// ## File cleaner
// Read a file, remove all the extra spaces and write it back to the same file.

// For example, if the file input was
// ```
// hello     world    my    name   is       raman
// ```

// After the program runs, the output should be

// ```
// hello world my name is raman
// ```
const fs = require("fs");

fs.readFile("a.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    let result = "";

    for (let i = 0; i < data.length; i++) {

        if (data[i] === " ") {
            result += " ";

            // Skip all extra spaces
            while (data[i + 1] === " ") {
                i++;
            }
        } else {
            result += data[i];
        }
    }

    fs.writeFile("a.txt", result, (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("File cleaned");
    });
});


// data.replace(/\s+/g, " ")    
// means:

// Find every sequence of one or more whitespace characters and replace each sequence with exactly one space.