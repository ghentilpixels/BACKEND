const express = require ('express');
const path = require('path');
const server = express();



const homePage = (req, res) => {
    res.send("<h1>This Home Page</h1>")

}

const aboutPage = (req, res) => {
  res.send("<h1>This is About Page</h1>");
};

const servicesPage = (req, res) => {
  res.send("<h1>This is Services Page</h1>");
};

const productsPage = (req, res) => {
  const products = [
    {name: "Mango", price: 10 },
    {name: "Milo", price: 20 },
  ];
    res.json(products);
};





// Middleware function to log the request method and URL
const homePageMiddleware = (req, res, next) => {
    res.send("<h1>This is Home Page Middleware</h1>");
    console.log("Middleware is running");
    next();

};

const aboutPageMiddleware = (req, res, next) => {
  res.send("<h1>This is About Page Middleware</h1>");
  console.log("about Middleware is running");
  next();
};

const servicesPageMiddleware = (req, res, next) => {
  res.send("<h1>This is Services Page Middleware</h1>");
  console.log("services Middleware is running");
  next();
};

const productsPageMiddleware = (req, res, next) => {
//   res.send("<h1>This is Products Page Middleware</h1>");
  console.log("products Middleware is running");
  next();
}



// server.get("/",homePageMiddleware, homePage);
server.get("/about", aboutPageMiddleware, aboutPage);
server.get("/services", servicesPageMiddleware, servicesPage);
server.get("/products", productsPageMiddleware, productsPage);
// Serve static files from the 'public' directory
server.use(express.static(path.join(__dirname, 'public')));


server.listen(4100,()=>{
    console.log("My Server is listening on port 4100")})


