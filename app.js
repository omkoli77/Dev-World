import express from "express";
const app = express();

app.get("/test", (req, res)=>{
    res.send("Testing Response");
});

app.listen(8080, ()=>{
    console.log("Server is on port 8080");
});