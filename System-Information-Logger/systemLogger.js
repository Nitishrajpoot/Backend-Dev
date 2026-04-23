// systemLogger.js
const fs = require("fs");
const os = require("os");

setInterval(() => {
  const data = `
Time: ${new Date()}
CPU: ${os.cpus().length} cores
Memory: ${Math.round(os.freemem() / 1024 / 1024)} MB free
Platform: ${os.platform()}
--------------------------
`;

  fs.appendFile("system-log.txt", data, (err) => {
    if (err) console.error(err);
    else console.log("Logged system info");
  });
}, 5000);