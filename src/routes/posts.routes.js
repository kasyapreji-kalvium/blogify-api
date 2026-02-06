const express = require("express"); //importing express

const router = express.Router(); //creating a router object
const postController = require("../controllers/post.controllers");
 //importing the post controller



router.get("/", postController.getAllpost); //defining a route for the /controllers URL and using the getAllpost function from the post controller to handle the request
  
// router.get("/", (req,res) =>{
//     res.send("This message is coming from modular routes folder"); //sending a response to the client

// });

module.exports = router; //exporting the router object to be used in other files

//src/routes/post.routes.js