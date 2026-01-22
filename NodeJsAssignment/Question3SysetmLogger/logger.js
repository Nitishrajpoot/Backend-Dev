const os = require('os');
const fs = require('fs');

// Run every 5 seconds
setInterval(() => {
    const logData = `
Time: ${new Date().toLocaleString()}
Platform: ${os.platform()}
CPU Architecture: ${os.arch()}
Total Memory: ${(os.totalmem() / 1024 / 1024).toFixed(2)} MB
Free Memory: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB
-----------------------------------
`;

    fs.appendFile('systemInfo.txt', logData, (err) => {
        if (err) {
            console.log("Error writing system information");
        } else {
            console.log("System info logged...");
        }
    });

}, 5000);
