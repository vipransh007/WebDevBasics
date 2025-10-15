import express from "express";

const app = express();
const port= 3000;

app.get("/", (req,res) =>{
    res.send("hiee there bitch my name is marshall !!!");});

    
app.get("/about", (req,res) =>{
    res.send("<h1> About me </h1><p>My name is Angela </p>");});
    
app.get("/contact", (req,res) =>{
    res.send("<h1> CONTACT ME </h1> <p>Phone no.-9307448505 </p>");});
app.listen(port , () => {
    console.log(`Server started on port ${port}`);
});