const fs = require("fs");
 
// fs.writeFile("message.txt", "hello from node js",
// (err) => {
//     if (err) throw err;
//     console.log("The file has been saved!");
//   });
//   const fs = require('fs');

fs.readFile('C:\message.txt', "utf8", (err, data) => {
  if (err) throw err;
    console.log(data);

});

