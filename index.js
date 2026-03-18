// This is a simple Express server that serves static files and handles some routes and middleware
// Express is a web framework for Node.js, it helps us to create a server and handle routes and middleware

const express = require("express");

//this is a built in module, it helps us to work with file paths

const path = require("path");

// This is the main file for our server, it will handle all the routes and the middleware
const server = express();

//  This middleware is used to parse the incoming request body as JSON
server.use(express.urlencoded({ extended: true }));

server.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// This middleware is used to serve static files from the public folder
server.use(express.static(path.join(__dirname, "public")));

// homepage
server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// about page
server.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "about.html"));
});
// form page
server.post("/form", (req, res) => {
  res.send("Form received");
  console.log(req.body);
});
// update form
server.put("/update", (req, res) => {
  res.send("Form updated");
});
// delete form
server.delete("/delete", (req, res) => {
  res.send("Data deleted");
});

// This is the code to start the server and listen on port 4100
server.listen(4100, () => {
  console.log("Hi, running on port 4100");
});
