 // 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade) 
  
const fs = require("fs");

const stream = fs.createReadStream("./big.txt");

stream.on("data", (chunk) => {
  console.log(chunk.toString());
});

stream.on("end", () => {
  console.log("Finished reading file");
});



// 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade) 
  

const fs = require("fs");

const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("File copied using streams");
});



// 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade) 
// • Input Example: "./data.txt", "./data.txt.gz"
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

pipeline(
  fs.createReadStream("./data.txt"),
  zlib.createGzip(),
  fs.createWriteStream("./data.txt.gz"),
  (err) => {
    if (err) console.error(err);
    else console.log("File compressed successfully");
  }
);


 
// Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades): 
  

// {
//   "users": []
// }
const fs = require("fs");

function readUsers() {
  return JSON.parse(fs.readFileSync("users.json"));
}

function writeUsers(data) {
  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));
}
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade) 
// o URL: POST /user 
 
if (req.method === "POST" && req.url === "/user") {
  let body = "";

  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    const newUser = JSON.parse(body);
    const data = readUsers();

    const exists = data.users.find(u => u.email === newUser.email);
    if (exists) {
      res.end("Email already exists");
      return;
    }

    newUser.id = Date.now();
    data.users.push(newUser);
    writeUsers(data);

    res.end("User added successfully");
  });
}


 
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL (1 Grade) 
// Note: Remember to update the corresponding values in the JSON file 
// o URL: PATCH /user/id 
 
if (req.method === "PATCH" && req.url.startsWith("/user/")) {
  const id = req.url.split("/")[2];
  let body = "";

  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    const updates = JSON.parse(body);
    const data = readUsers();

    const user = data.users.find(u => u.id == id);
    if (!user) {
      res.end("User not found");
      return;
    }

    Object.assign(user, updates);
    writeUsers(data);

    res.end("User updated");
  });
}
// 3. Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade) 
// Note: Remember to delete the user from the file 
// o URL: DELETE /user/id 
 
if (req.method === "DELETE" && req.url.startsWith("/user/")) {
  const id = req.url.split("/")[2];
  const data = readUsers();

  data.users = data.users.filter(u => u.id != id);
  writeUsers(data);

  res.end("User deleted");
}
// 4. Create an API that gets all users from the JSON file. (1 Grade) 
// o URL: GET /user 
 
if (req.method === "GET" && req.url === "/user") {
  const data = readUsers();
  res.end(JSON.stringify(data.users));
}
// 5. Create an API that gets User by ID. (1 Grade) 
// o URL: GET /user/:id 
// o Output:
if (req.method === "GET" && req.url.startsWith("/user/")) {
  const id = req.url.split("/")[2];
  const data = readUsers();

  const user = data.users.find(u => u.id == id);
  res.end(JSON.stringify(user || "User not found"));
}
 // Part3: Node Internals (3 Grades): 
// 1. What is the Node.js Event Loop? (0.5 Grade) 

// هو المسئول عن تنفيذ المهام غير المتزامنة في Node.js.

// 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade) 

// مكتبة C++:

// بتدير الـ Event Loop

// بتشغّل async operations

// بتتعامل مع Thread Pool


// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade) 

// JS يبعث المهمة

// Libuv ينفذها

// النتيجة ترجع للـ Event Queue

// Event Loop ينفذ callback


// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade) 

// Call Stack: تنفيذ الكود الحالي

// Event Queue: callbacks الجاهزة

// Event Loop: ينقل من queue للـ stack

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade) 

// بيشغّل:

// fs

// crypto

// DNS

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade) 
// Blocking: يوقف البرنامج

// Non-Blocking: يكمّل عادي


// How to deliver the bonus? 


// var majorityElement = function(nums) {
//   let count = 0;
//   let candidate = null;

//   for (let num of nums) {
//     if (count === 0) candidate = num;
//     count += (num === candidate) ? 1 : -1;
//   }
//   return candidate;
// };


