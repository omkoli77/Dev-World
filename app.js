import express from "express";
import connectDb from "./src/database.js";
import User from "./src/models/user.model.js";
const app = express();

app.use(express.urlencoded({extended: true}))

app.post("/api/v1/signup", async (req, res)=>{
    let {name, email, phoneNumber, password, gender} = req.body;
    const user = new User(req.body);
    const registeredUser = await user.save();
    console.log("signup request recived ", registeredUser);
    res.send("User registered successfully");
});

app.get("/api/v1/users", (req, res)=>{
    console.log("get all users request recived");
    res.send("User registred successfully");
});

connectDb()
.then(()=>{   
    console.log("Database connection was successfully");
    app.listen(8080, ()=>{
        console.log("server is on port 8080")
    });
})
.catch((error)=>{
    console.log("Database Connection Not Connected");
    console.log(error)
});